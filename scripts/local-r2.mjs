// Local-only R2 subset. A single atomic file contains metadata and bytes.
import {mkdir,open,readdir,readFile,writeFile,rename,unlink} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {createHash,randomUUID} from 'node:crypto';

export class LocalR2 {
  constructor(directory) {this.directory=resolve(directory);}
  path(key) {return join(this.directory,createHash('sha256').update(key).digest('hex')+'.r2');}
  info(meta) {
    return {...meta,uploaded:new Date(meta.uploaded),writeHttpMetadata(headers) {
      if(meta.httpMetadata.contentType) headers.set('Content-Type',meta.httpMetadata.contentType);
    }};
  }
  async readHeader(filePath) {
    let file;
    try {
      file=await open(filePath,'r');
      const length=Buffer.alloc(4);const first=await file.read(length,0,4,0);
      if(first.bytesRead!==4 || length.readUInt32BE()>65536) throw new Error('Corrupt local R2 header');
      const bytes=Buffer.alloc(length.readUInt32BE());const result=await file.read(bytes,0,bytes.length,4);
      if(result.bytesRead!==bytes.length) throw new Error('Corrupt local R2 metadata');
      return JSON.parse(bytes.toString());
    } finally {if(file) await file.close();}
  }
  async put(key,value,options={}) {
    const bytes=Buffer.from(await new Response(value).arrayBuffer());
    const etag=createHash('md5').update(bytes).digest('hex');
    const meta={key,size:bytes.length,etag,httpEtag:'"'+etag+'"',uploaded:new Date().toISOString(),version:randomUUID(),httpMetadata:options.httpMetadata || {},customMetadata:options.customMetadata || {}};
    const header=Buffer.from(JSON.stringify(meta));
    if(header.length>65536) throw new Error('Local R2 metadata too large');
    const length=Buffer.alloc(4);length.writeUInt32BE(header.length);
    await mkdir(this.directory,{recursive:true,mode:0o700});
    const destination=this.path(key),temporary=destination+'.'+randomUUID()+'.tmp';
    try {
      await writeFile(temporary,Buffer.concat([length,header,bytes]),{mode:0o600});
      await rename(temporary,destination);
    } finally {await unlink(temporary).catch(error=>{if(error.code!=='ENOENT') throw error;});}
    return this.info(meta);
  }
  async head(key) {
    try {
      const meta=await this.readHeader(this.path(key));
      if(meta.key!==key) throw new Error('Local R2 key mismatch');
      return this.info(meta);
    } catch(error) {if(error.code==='ENOENT') return null;throw error;}
  }
  async get(key) {
    try {
      const stored=await readFile(this.path(key));const size=stored.readUInt32BE(0);
      if(size>65536 || size+4>stored.length) throw new Error('Corrupt local R2 metadata');
      const meta=JSON.parse(stored.subarray(4,size+4).toString()),bytes=stored.subarray(size+4);
      if(meta.key!==key || meta.size!==bytes.length) throw new Error('Corrupt local R2 object');
      return {...this.info(meta),body:new ReadableStream({start(controller){controller.enqueue(new Uint8Array(bytes));controller.close();}}),arrayBuffer:async()=>Uint8Array.from(bytes).buffer,text:async()=>bytes.toString(),json:async()=>JSON.parse(bytes.toString())};
    } catch(error) {if(error.code==='ENOENT') return null;throw error;}
  }
  async list(options={}) {
    const prefix=typeof options.prefix==='string'?options.prefix:'';
    const cursor=typeof options.cursor==='string'?options.cursor:undefined;
    const rawLimit=Number.isInteger(options.limit)?options.limit:1000;
    const limit=Math.max(1,Math.min(1000,rawLimit));
    let entries;
    try {entries=await readdir(this.directory);}
    catch(error) {if(error.code==='ENOENT') return {objects:[],truncated:false};throw error;}
    const matched=[];
    for(const entry of entries) {
      if(!entry.endsWith('.r2')) continue;
      let meta;
      try {meta=await this.readHeader(join(this.directory,entry));}
      catch(error) {if(error.code==='ENOENT') continue;throw error;}
      if(typeof meta.key!=='string') continue;
      if(prefix && !meta.key.startsWith(prefix)) continue;
      if(cursor!==undefined && meta.key<=cursor) continue;
      matched.push(meta);
    }
    matched.sort((a,b)=>a.key<b.key?-1:a.key>b.key?1:0);
    const truncated=matched.length>limit;
    const page=truncated?matched.slice(0,limit):matched;
    const result={objects:page.map(meta=>this.info(meta)),truncated};
    if(truncated && page.length) result.cursor=page[page.length-1].key;
    return result;
  }
  async delete(keys) {
    const list=Array.isArray(keys)?keys:[keys];
    for(const key of list) {
      await unlink(this.path(key)).catch(error=>{if(error.code!=='ENOENT') throw error;});
    }
  }
}
