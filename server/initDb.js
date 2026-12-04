import fs from 'fs';import pg from 'pg';import {url,pool} from './db.js';
const u=new URL(url),name=u.pathname.slice(1);u.pathname='/postgres';
const admin=new pg.Client({connectionString:u.toString()});
await admin.connect();
if(!(await admin.query('SELECT 1 FROM pg_database WHERE datname=$1',[name])).rowCount)await admin.query(`CREATE DATABASE "${name}"`);
await admin.end();
for(const f of ['schema','seed','seed_ru'])await pool.query(fs.readFileSync(new URL(`../database/${f}.sql`,import.meta.url),'utf8'));
console.log('rows:',(await pool.query('SELECT count(*) FROM porsche_models')).rows[0].count);await pool.end();
