import pg from 'pg';import 'dotenv/config';
export const url=process.env.DATABASE_URL||'postgres://postgres:postgres@localhost:5432/porsche_db';
export const pool=new pg.Pool({connectionString:url});
