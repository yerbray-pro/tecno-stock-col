import { createFileRoute } from "@tanstack/react-router";
import { inflateSync, deflateSync } from "node:zlib";

const originals = [
  "/__l5e/assets-v1/44156735-552d-4d94-a2be-075f2a8b0aa2/dashboard-claro.png",
  "/__l5e/assets-v1/cf1716fa-b756-4125-b192-143604b3138e/inventario-claro.png",
  "/__l5e/assets-v1/b5d76eae-d616-488d-846d-7569e91bce13/inventario-oscuro.png",
  "/__l5e/assets-v1/d1e62486-e90c-47b7-945f-c3709168ea77/movimientos-oscuro.png",
] as const;
const names = [
  [[2140,0,2430,125],[0,1260,380,1398]],
  [[2160,0,2440,130],[0,1270,380,1389],[1830,790,2220,1220]],
  [[2130,0,2440,130],[0,1280,380,1399]],
  [[1720,0,2050,100],[440,264,790,340]],
] as const;
function crc32(bytes: Uint8Array) {
 let v=0xffffffff; for(const b of bytes){v^=b;for(let n=0;n<8;n++)v=(v>>>1)^(v&1?0xedb88320:0)}return (v^0xffffffff)>>>0;
}
function chunk(type:string,data:Uint8Array) {
 const out=Buffer.alloc(data.length+12);out.writeUInt32BE(data.length,0);out.write(type,4,4,"ascii");out.set(data,8);
 out.writeUInt32BE(crc32(out.subarray(4,8+data.length)),8+data.length);return out;
}
function redactPNG(buf:Buffer,rects:readonly (readonly number[])[]):Buffer{
 if(buf.toString("hex",0,8)!=="89504e470d0a1a0a")throw Error("PNG inválido");
 let width=0,height=0,depth=0,color=0,interlace=0,off=8;const pieces:Buffer[]=[];
 while(off<buf.length){
  const len=buf.readUInt32BE(off),typ=buf.toString("ascii",off+4,off+8),value=buf.subarray(off+8,off+8+len);
  if(typ==="IHDR"){width=value.readUInt32BE(0);height=value.readUInt32BE(4);depth=value[8];color=value[9];interlace=value[12];}
  if(typ==="IDAT")pieces.push(Buffer.from(value));
  off+=len+12;if(typ==="IEND")break;
 }
 if(depth!==8||color!==6||interlace!==0)throw Error("PNG no RGBA 8 bits");
 const bpp=4,stride=width*bpp,raw=inflateSync(Buffer.concat(pieces)),pix=Buffer.alloc(height*stride);
 const paeth=(a:number,b:number,c:number)=>{const p=a+b-c,da=Math.abs(p-a),db=Math.abs(p-b),dc=Math.abs(p-c);return da<=db&&da<=dc?a:db<=dc?b:c};
 for(let y=0;y<height;y++){const idx=y*(stride+1),filter=raw[idx],s=raw.subarray(idx+1,idx+1+stride),d=pix.subarray(y*stride,(y+1)*stride),p=y?pix.subarray((y-1)*stride,y*stride):undefined;
  for(let x=0;x<stride;x++){const a=x>=bpp?d[x-bpp]:0,b=p?p[x]:0,c=p&&x>=bpp?p[x-bpp]:0;let add=0;
   if(filter===1)add=a;else if(filter===2)add=b;else if(filter===3)add=(a+b)>>1;else if(filter===4)add=paeth(a,b,c);else if(filter!==0)throw Error("Filtro PNG desconocido");
   d[x]=(s[x]+add)&255;
  }
 }
 // Pixelado permanente de datos personales: bloques sólidos de 24 x 24 píxeles.
 for(const [left,top,right,bottom] of rects){const x0=Math.max(0,Math.min(width,left)),x1=Math.max(0,Math.min(width,right)),y0=Math.max(0,Math.min(height,top)),y1=Math.max(0,Math.min(height,bottom));
  for(let y=y0;y<y1;y+=24)for(let x=x0;x<x1;x+=24){let rr=0,gg=0,bb=0,n=0;const xx=Math.min(x1,x+24),yy=Math.min(y1,y+24);
   for(let j=y;j<yy;j+=2)for(let i=x;i<xx;i+=2){const k=(j*width+i)*4;rr+=pix[k];gg+=pix[k+1];bb+=pix[k+2];n++}
   const R=Math.round(rr/n),G=Math.round(gg/n),B=Math.round(bb/n);
   for(let j=y;j<yy;j++)for(let i=x;i<xx;i++){const k=(j*width+i)*4;pix[k]=R;pix[k+1]=G;pix[k+2]=B;pix[k+3]=255}
  }
 }
 const filtered=Buffer.alloc(height*(stride+1));for(let y=0;y<height;y++)pix.copy(filtered,y*(stride+1)+1,y*stride,(y+1)*stride);
 const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(width,0);ihdr.writeUInt32BE(height,4);ihdr[8]=8;ihdr[9]=6;
 return Buffer.concat([buf.subarray(0,8),chunk("IHDR",ihdr),chunk("IDAT",deflateSync(filtered,{level:6})),chunk("IEND",Buffer.alloc(0))]);
}
export const Route=createFileRoute("/api/landing-privacy-temp")({
 server:{handlers:{GET:async({request})=>{
  const url=new URL(request.url);const id=Number(url.searchParams.get("id"));const part=Number(url.searchParams.get("part")||"0");
  if(!Number.isInteger(id)||id<0||id>3||!Number.isInteger(part)||part<0)return Response.json({ok:false},{status:400});
  try{
   const base="https://tecno-stock-col.lovable.app";
   const r=await fetch(base+originals[id],{signal:AbortSignal.timeout(20000)});
   if(!r.ok)throw Error("Imagen no disponible "+r.status);
   const b=redactPNG(Buffer.from(await r.arrayBuffer()),names[id]);
   const length=65536;return Response.json({ok:true,id,part,totalParts:Math.ceil(b.length/length),totalBytes:b.length,base64:b.subarray(part*length,(part+1)*length).toString("base64")},{headers:{"cache-control":"no-store"}});
  }catch(e){return Response.json({ok:false,error:e instanceof Error?e.message:String(e)},{status:500,headers:{"cache-control":"no-store"}})}
 }}}
});
