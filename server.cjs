const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const root = path.join(__dirname, 'dist');
const MIME = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.svg':'image/svg+xml'};
function createServer() {
  return http.createServer(async (req,res) => {
    if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405,{'Allow':'GET, HEAD'}); return res.end('Method not allowed'); }
    try {
      const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      const file = path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
      if (!file.startsWith(root+path.sep)) {res.writeHead(403);return res.end('Forbidden');}
      const data = await fs.readFile(file);
      res.writeHead(200, {'Content-Type':MIME[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
      res.end(req.method==='HEAD'?undefined:data);
    } catch(e) {res.writeHead(e.code==='ENOENT'||e.code==='EISDIR'?404:400);res.end('Not found');}
  });
}
if (require.main===module) {
  const port=Number(process.env.PORT||8080);
  const server=createServer();
  server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'Port '+port+' is busy. Stop the other server or set PORT to another port.':e.message);process.exitCode=1});
  server.listen(port,'127.0.0.1',()=>console.log('LearnSphere running at http://localhost:'+port+' — press Ctrl+C to stop.'));
}
module.exports={createServer};
