const fs=require('node:fs'),path=require('node:path'),http=require('node:http')
const tmp=path.join(__dirname,'private'),pub=path.resolve(__dirname,'../public')
function files(){
 const map={'/':path.join(__dirname,'index.html')}
 for(const name of fs.readdirSync(tmp))if(/^(tank-|mini-|triple-)[a-z0-9-]+\.(mp4|webm|webp)$/.test(name))map['/'+name]=path.join(tmp,name)
 for(const name of ['0.webm','1.webm','2.webm','3.webm','4.webm','loop3.mp4','ends.jpg','bg.jpg'])map['/'+name]=path.join(tmp,name)
 for(const folder of ['images/hero','media/hero/background','media/hero/fish','media/hero/fallbacks','media/hero/posters']){
 const dir=path.join(pub,folder)
 for(const name of fs.readdirSync(dir))if(/\.(webp|avif|png|webm|mp4)$/.test(name))map['/'+name]=path.join(dir,name)
 }
 return map
}
http.createServer((req,res)=>{
 const map=files(),url=req.url
 if(url==='/sizes')return res.end(JSON.stringify(Object.fromEntries(Object.entries(map).filter(([k,f])=>fs.existsSync(f)).map(([k,f])=>[k.slice(1),fs.statSync(f).size]))))
 const file=Object.hasOwn(map,url)&&map[url]
 if(!file||!fs.existsSync(file)){res.writeHead(404);return res.end()}
 const size=fs.statSync(file).size,ext=path.extname(file).slice(1)
 const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'')
 let start=range?Number(range[1]):0,end=Math.min(size-1,Number(range?.[2]||size-1))
 if(start>end){res.writeHead(416);return res.end()}
 res.writeHead(range?206:200,{'Content-Type':({html:'text/html; charset=utf-8',mp4:'video/mp4',webm:'video/webm',jpg:'image/jpeg'})[ext]||'image/'+ext,'Accept-Ranges':'bytes','Content-Length':end-start+1,...range?{'Content-Range':'bytes '+start+'-'+end+'/'+size}:{}})
 if(req.method==='HEAD')return res.end()
 fs.createReadStream(file,{start,end}).pipe(res)
}).listen(5184,'127.0.0.1')
