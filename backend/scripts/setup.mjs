import {existsSync,writeFileSync} from 'node:fs';
import {randomBytes} from 'node:crypto';
const file=new URL('../../.env',import.meta.url);
if(!existsSync(file)){writeFileSync(file,`PORT=5000\nMONGO_URI=mongodb://127.0.0.1:27017/tasktrack\nJWT_SECRET=${randomBytes(48).toString('hex')}\n`,{mode:0o600});console.log('Created root .env');}else console.log('Existing .env preserved');
