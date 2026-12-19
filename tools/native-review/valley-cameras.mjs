// Match go() and the eye-height outdoor camera in walk.mjs. These are the
// public map stops only. Hidden finds and unlockable cars stay out of stills.
import {writeFile,mkdir} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const [outputArg,era='brick',distArg]=process.argv.slice(2);
if(!outputArg||!['brick','photo','modern'].includes(era))
 throw new Error('Usage: node tools/native-review/valley-cameras.mjs OUTPUT [brick|photo|modern] [DIST]');
const output=resolve(outputArg),dist=resolve(distArg||fileURLToPath(new URL('../../dist',import.meta.url)));
const source=file=>import(pathToFileURL(resolve(dist,file)));
const {getValleyDirectory}=await source('valley-directory.mjs');
const {world,RISE}=await source('plan.mjs');
const {cameraNear:near,cameraFar:far}=await source('render-depth.mjs');
const cameras={};
for(const {key,source:p} of getValleyDirectory(era)){
 const [x,z]=world(p.p),[tx,tz]=world(p.target);
 const h=(p.height??p.level*RISE)+1.64,aim=h+Math.hypot(tx-x,tz-z)*Math.tan(p.pitch??0);
 cameras[key]={eye:[x,h,z],look:[tx,aim,tz],near,far,fov:p.fov||69,lensShift:p.lensShift||0,area:'outdoor',mode:'day'};
}
await mkdir(dirname(output),{recursive:true});
await writeFile(output,JSON.stringify(cameras,null,2)+'\n');
