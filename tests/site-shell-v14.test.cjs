const fs=require('fs'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'..');const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const index=read('index.html'),workspace=read('workspace.html'),s=read('assets/site-shell-v14.js'),u=read('assets/experience-v14.js');
for(const doc of [index,workspace]){assert(doc.includes('assets/site-shell-v14.css'));assert(doc.includes('assets/site-shell-v14.js'));assert(doc.includes('assets/experience-v14.css'));assert(doc.includes('assets/experience-v14.js'));}
for(const id of ['v11MessageInput','bbMemoryLab','v11Projects','bbGlyphBgMode','bbPixelGrid','hashInput','mixSlider'])assert(workspace.includes(`id="${id}"`),id);
for(const name of ['home','discover','lab','explorer','forge','research'])assert(s.includes(name));
assert(u.includes('networkTransform'));assert(u.includes('PASS'));assert(read('assets/bin-binary.svg').includes('01101110'));
assert(fs.existsSync(path.join(root,'home-approved-original.html')));
console.log('BinBol v1.4 wrapper/static contracts PASS');
