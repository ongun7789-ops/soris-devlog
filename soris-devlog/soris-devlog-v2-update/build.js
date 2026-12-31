const fs=require('fs'),path=require('path');
function read(dir){return fs.existsSync(dir)?fs.readdirSync(dir).filter(x=>x.endsWith('.json')).map(x=>JSON.parse(fs.readFileSync(path.join(dir,x),'utf8'))):[];}
const posts=read('posts').concat(read('../posts'));const unique=[...new Map(posts.map(p=>[p.title+'|'+p.date,p])).values()].sort((a,b)=>String(b.date).localeCompare(String(a.date)));
fs.writeFileSync('content.json',JSON.stringify({posts:unique,games:read('games'),site:JSON.parse(fs.readFileSync('settings/site.json','utf8'))}));
if(fs.existsSync('../images'))fs.cpSync('../images','images',{recursive:true,force:false});
