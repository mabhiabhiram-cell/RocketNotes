const assert=require('node:assert/strict');
const {createServer}=require('../server.cjs');
(async()=>{
 const server=createServer();
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port;
 try {
  for (const [file,mime] of [['/','text/html'],['/styles.css?v=3','text/css'],['/app.js?v=3','text/javascript'],['/topics.js','text/javascript'],['/content.js','text/javascript'],['/manifest.json','application/json'],['/sw.js','text/javascript']]) {
    const r=await fetch(url+file);assert.equal(r.status,200);assert.match(r.headers.get('content-type'),new RegExp(mime));assert.ok((await r.text()).length>10);
    console.log('PASS HTTP '+file);
  }
  assert.equal((await fetch(url+'/missing')).status,404);
  assert.equal((await fetch(url+'/',{method:'POST'})).status,405);
  assert.equal((await fetch(url+'/%2e%2e%2fpackage.json')).status,403);
 } finally {server.closeAllConnections?.();await new Promise(resolve=>server.close(resolve));}
})().catch(e=>{console.error(e);process.exitCode=1});
