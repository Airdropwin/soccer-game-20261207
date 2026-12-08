import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {extname,resolve,join,sep} from 'node:path';
const root=resolve('game');
const args=process.argv.slice(2);
const at=args.indexOf('--port');
const port=at>=0?Number(args[at+1])||8080:8080;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json'};
createServer(async(req,res)=>{let path;try{path=decodeURIComponent(new URL(req.url||'/', 'http://localhost').pathname);}catch{res.writeHead(400).end('bad request');return;}if(path.endsWith('/'))path+='index.html';const file=resolve(join(root,path));if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403).end('forbidden');return;}try{const info=await stat(file);if(!info.isFile())throw new Error('not file');const body=await readFile(file);res.writeHead(200,{'content-type':types[extname(file)]||'application/octet-stream','content-length':body.length,'cache-control':'no-store'}).end(body);}catch{res.writeHead(404).end('not found');}}).listen(port,'127.0.0.1',()=>console.log('game/ is on http://127.0.0.1:'+port));
