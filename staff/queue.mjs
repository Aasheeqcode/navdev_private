import {mkdirSync} from 'node:fs';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';

const dir=join(homedir(),'.navdev-local');
let db;
function open(){
 if(db)return db;
 mkdirSync(dir,{recursive:true,mode:0o700});
 db=new DatabaseSync(join(dir,'sports.sqlite'));
 db.exec("CREATE TABLE IF NOT EXISTS requests(ref TEXT PRIMARY KEY, payload TEXT NOT NULL, status TEXT NOT NULL, partnerRef TEXT DEFAULT '')");
 return db;
}
export function enqueue(record){
 const conn=open();
 const {created,...details}=record;
 const result=conn.prepare('INSERT OR IGNORE INTO requests(ref,payload,status) VALUES(?,?,?)').run(record.reference,JSON.stringify(record),'Pending');
 if(!result.changes){
  const {created:original,...previous}=JSON.parse(conn.prepare('SELECT payload FROM requests WHERE ref=?').get(record.reference).payload);
  if(JSON.stringify(previous)!==JSON.stringify(details))throw Error('Reference already used');
 }
 return true;
}
export function list(){
 return open().prepare('SELECT * FROM requests ORDER BY rowid DESC').all().map(({payload,status,partnerRef})=>({...JSON.parse(payload),status,partnerRef}));
}
export function update(reference,status,partnerRef){
 const item=list().find(r=>r.reference===reference);
 if(!item||typeof partnerRef!=='string'||partnerRef.length>120)return false;
 const choices=item.kind==='booking'?['Pending','Checking','Confirmed','Unavailable','Cancelled']:['Pending','Contacted','Proposal sent','Closed'];
 if(!choices.includes(status)||(status==='Confirmed'&&!partnerRef.trim()))return false;
 return !!open().prepare('UPDATE requests SET status=?,partnerRef=? WHERE ref=?').run(status,partnerRef.trim(),reference).changes;
}
