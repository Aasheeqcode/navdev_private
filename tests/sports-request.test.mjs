import test from 'node:test';
import assert from 'node:assert/strict';
import api from '../api/sports-request.js';
import {dayInIndia,problem,preferences} from '../src/sports-request.js';

const data={kind:'booking',key:'a'.repeat(32),area:'Ambattur',venue:'Nathella Vidhyodaya',game:'Football',date:dayInIndia(Date.now()+86400000),time:'18:00',duration:'60',name:'Test',phone:'9000000000',people:'8',consent:true};
test('Match venue, sport, length and date',()=>{
 assert.equal(problem(data),'');
 assert.ok(problem({...data,area:'Arumbakkam'}));
 assert.ok(problem({...data,game:'Basketball'}));
 assert.ok(problem({...data,date:'2020-01-01'}));
 assert.ok(problem({...data,consent:false}));
 assert.ok(!preferences({...data,duration:'120'}).includes('22:30'));
});
test('Check live times before sending to CRM',async t=>{
 const send=async (body=data)=>{
  const res={setHeader(){},end(s){this.json=JSON.parse(s)}};
  await api({headers:{'content-type':'application/json'},method:'POST',body},res);
  return res;
 };
 delete process.env.NAVDEV_SPORTS_WEBHOOK;
 assert.equal((await send()).statusCode,503);
 process.env.NAVDEV_SPORTS_WEBHOOK='https://example.invalid/crm';
 process.env.NAVDEV_SLOTS_URL='https://example.invalid/times';
 const delivered=[];
 t.mock.method(globalThis,'fetch',async (url,options)=>{
  if(String(url).startsWith('https://example.invalid/times'))return Response.json({times:['18:00']});
  assert.equal(String(url),'https://example.invalid/crm');
  const payload=JSON.parse(options.body);
  assert.equal(options.headers['Idempotency-Key'],payload.reference);
  delivered.push(payload);
  return Response.json({received:true});
 });
 assert.equal((await send({...data,time:'19:00'})).statusCode,409);
 assert.equal(delivered.length,0);
 const receipt=await send();
 assert.equal(receipt.statusCode,201);
 assert.equal(receipt.json.local,false);
 assert.equal(delivered[0].venueId,'nathella');
 assert.equal(delivered[0].status,'Pending');
 assert.equal((await send({...data,kind:'partnership',key:'b'.repeat(32),partner:'Companies',interest:'Office league',organisation:'Example',email:'office@example.org'})).statusCode,201);
 assert.equal(delivered[1].interest,'Office league');
 assert.equal(delivered[1].venue,undefined);
});
