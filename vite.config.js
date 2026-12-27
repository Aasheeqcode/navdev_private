import {defineConfig} from 'vite';
import {handler} from './api/sports-request.js';
import {enqueue} from './staff/queue.mjs';

function mount(server){
 server.middlewares.use('/api/sports-request',handler(enqueue));
}
export default defineConfig({plugins:[{name:'navdev-local-requests',configureServer:mount,configurePreviewServer:mount}]});
