import {createPublicServer} from './public-server.mjs';
const {server}=createPublicServer();
server.listen(Number(process.env.PORT||3000),'0.0.0.0');
for(const signal of ['SIGTERM','SIGINT'])process.on(signal,()=>server.close(()=>process.exit()));
