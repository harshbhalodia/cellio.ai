// Node 18+. Regenerate community.js from the complete reviewed set.
const fs=require("node:fs"),path=require("node:path");
const source = process.argv[2];
if(!source)throw Error("Pass a folder containing reviewed JSON exports.");
const files = fs.readdirSync(source).filter(f=>f.endsWith(".json")).sort();
if(!files.length)throw Error("No JSON files to import.");
const entries=[],images=[];
for(const file of files){
 const p=JSON.parse(fs.readFileSync(path.join(source,file),"utf8"));
 const slug=path.basename(file,".json");
 const requireValue=(test,key)=>{if(!test)throw Error(`Invalid ${key} in ${file}`)};
 requireValue(/^[a-z0-9][a-z0-9-]{0,79}$/.test(slug),"filename");
 const id="community-"+slug;
 const safe={id,likes:0,tags:[],parts:[]};
 for(const key of ["name","author","description","category","level","tools","url"]){
  const v=p[key]??"";
  requireValue(typeof v==="string"&&v.length<=1000&&(!["name","author","description"].includes(key)||v.trim()),key);
  safe[key]=v.trim();
 }
 requireValue(["Robotics","Electronics","3D Printing","Tools","Home & Living","Education"].includes(safe.category),"category");
 requireValue(["Beginner","Intermediate","Advanced"].includes(safe.level),"level");
 requireValue(!safe.url||(/^https:\/\//i.test(safe.url)&&new URL(safe.url).protocol==="https:"),"design URL");
 requireValue(Number.isInteger(p.grams)&&p.grams>=0&&p.grams<=100000&&Number.isFinite(p.hours)&&p.hours>0&&p.hours<=10000,"time or mass");
 safe.grams=p.grams;safe.hours=p.hours;
 requireValue(Array.isArray(p.parts)&&p.parts.length<=250&&(p.parts.length||p.grams),"parts");
 for(const row of p.parts){
  requireValue(Array.isArray(row)&&row.length===3,"part");
  const [name,n,cost]=row;
  requireValue(typeof name==="string"&&name.trim()&&name.length<=120&&Number.isInteger(n)&&n>0&&n<=10000&&Number.isFinite(cost)&&cost>=0&&cost<=100000,"component");
  safe.parts.push([name,n,cost]);
 }
 const img=String(p.image||"").match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
 if(img){
  const bytes=Buffer.from(img[2],"base64");
  const signature=img[1]==="png"?"89504e470d0a1a0a":img[1]==="jpeg"?"ffd8ff":"52494646";
  requireValue(bytes.length<=1000000&&bytes.toString("hex",0,8).startsWith(signature),"cover image");
  safe.image=`assets/${id}.${img[1]}`;
  images.push([safe.image,bytes]);
 }else if(/^assets\/[a-z0-9-]+\.(webp|jpeg|png)$/.test(p.image)&&fs.existsSync(path.join("docs",p.image))){
  safe.image=p.image;
 }else{
  requireValue(fs.existsSync(`docs/assets/${id}.webp`),`cover, provide docs/assets/${id}.webp`);
 }
 entries.push(safe);
}
for(const [file,bytes] of images)fs.writeFileSync(path.join("docs",file),bytes);
fs.writeFileSync("docs/community.js","// Generated from reviewed projects\n"+entries.map(p=>`projects.push(${JSON.stringify(p)});\n`).join(""));
console.log(`Prepared ${entries.length} projects. Review the changes before committing.`);

