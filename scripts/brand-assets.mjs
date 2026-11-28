// Deterministic production exports from the supplied logo sheet; no redrawing.
// Usage: node scripts/brand-assets.mjs source.png [path/to/node_modules]
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const sharp = process.argv[3] ? require(path.join(process.argv[3], 'sharp')) : require('sharp');
const root = process.cwd(), folder = path.join(root, 'assets/brand');
await fs.mkdir(folder, { recursive: true });
if (process.argv[2]) await fs.copyFile(process.argv[2], path.join(folder,'void-reference-sheet.png'));
const source = path.join(folder,'void-reference-sheet.png');
const input = await fs.readFile(source);
const primary = await sharp(input).extract({left:182,top:157,width:535,height:541}).png().toBuffer();
const ellipse = Buffer.from('<svg width="535" height="541"><ellipse cx="267.5" cy="270.5" rx="265.5" ry="268.5" fill="white"/></svg>');
const logo = await sharp(primary).composite([{input:ellipse,blend:'dest-in'}]).png().toBuffer();
await fs.writeFile(path.join(folder,'void-primary.png'),logo);
// Transfer only the ink coverage from the monochrome panel to alpha.
const {data,info}=await sharp(input).extract({left:1030,top:176,width:318,height:222}).removeAlpha().raw().toBuffer({resolveWithObject:true});
const mono=Buffer.alloc(info.width*info.height*4);
for(let i=0;i<info.width*info.height;i++){
  const luminance=.2126*data[i*3]+.7152*data[i*3+1]+.0722*data[i*3+2];
  mono[i*4]=mono[i*4+1]=mono[i*4+2]=17;
  mono[i*4+3]=Math.round(Math.max(0,Math.min(1,(240-luminance)/215))*255);
}
const mark=await sharp(mono,{raw:{width:info.width,height:info.height,channels:4}}).png().toBuffer();
await fs.writeFile(path.join(folder,'void-mark-ink.png'),mark);
for(let i=0;i<mono.length;i+=4)mono[i]=mono[i+1]=mono[i+2]=255;
await sharp(mono,{raw:{width:info.width,height:info.height,channels:4}}).png().toFile(path.join(folder,'void-mark-white.png'));
// Small icons use a tightly framed monochrome skull for legibility at 16px.
const square=await sharp(mark).resize(60,42).extend({left:2,right:2,top:11,bottom:11,background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer();
await fs.writeFile(path.join(root,'favicon.svg'),`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#e6e5e0"/><image x="2" y="11" width="60" height="42" href="data:image/png;base64,${mark.toString('base64')}"/></svg>`);
const iconBase=await sharp({create:{width:64,height:64,channels:4,background:'#e6e5e0'}}).composite([{input:square}]).png().toBuffer();
await sharp(iconBase).resize(32,32).png().toFile(path.join(root,'favicon-32.png'));
const sizes=[16,32,48,64],frames=await Promise.all(sizes.map(size=>sharp(iconBase).resize(size,size).png().toBuffer()));
const ico=Buffer.alloc(6+sizes.length*16);ico.writeUInt16LE(1,2);ico.writeUInt16LE(sizes.length,4);let offset=ico.length;
frames.forEach((frame,i)=>{const p=6+i*16;ico[p]=ico[p+1]=sizes[i];ico.writeUInt16LE(1,p+4);ico.writeUInt16LE(32,p+6);ico.writeUInt32LE(frame.length,p+8);ico.writeUInt32LE(offset,p+12);offset+=frame.length;});
await fs.writeFile(path.join(root,'favicon.ico'),Buffer.concat([ico,...frames]));
for(const [name,size,padding] of [['apple-touch-icon.png',180,18],['icon-192.png',192,20],['icon-512.png',512,52]]){
  const inner=size-padding*2;
  const resized=await sharp(logo).resize(inner,inner,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer();
  await sharp({create:{width:size,height:size,channels:4,background:'#08090b'}}).composite([{input:resized,left:padding,top:padding}]).png().toFile(path.join(root,name));
}
const poster=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><defs><radialGradient id="glow"><stop stop-color="#43184f" stop-opacity=".55"/><stop offset="1" stop-color="#08090b" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="#08090b"/><ellipse cx="200" cy="300" rx="470" ry="430" fill="url(#glow)"/><path d="M70 70H1130M70 560H1130" stroke="#ffffff28"/><image x="80" y="165" width="290" height="293" href="data:image/png;base64,${logo.toString('base64')}"/><g fill="#f6f4ef" font-family="Arial, Helvetica, sans-serif"><text x="432" y="245" font-weight="900" font-size="108" letter-spacing="-5">VOID</text><text x="437" y="317" font-size="35" letter-spacing="-1">Parsa Solhjoo</text><text x="439" y="367" font-size="24" fill="#c7c3c4">Visual design &amp; photography</text><text x="439" y="451" font-size="18" fill="#e27780">voidbyparsa.github.io</text></g></svg>`;
await sharp(Buffer.from(poster)).jpeg({quality:92,mozjpeg:true}).toFile(path.join(root,'og-preview.jpg'));
await fs.writeFile(path.join(root,'site.webmanifest'),JSON.stringify({name:'VOID — Parsa Solhjoo',short_name:'VOID',start_url:'/',display:'browser',background_color:'#08090b',theme_color:'#e6e5e0',icons:[{src:'/icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},{src:'/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any maskable'}]},null,2));
console.log('Exported original logo artwork, monochrome marks, favicon family, phone icons, and 1200×630 social image.');
