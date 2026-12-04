import express from 'express';import cors from 'cors';import {pool} from './db.js';
const app=express();app.use(cors(),express.json());
const wrap=f=>(q,s)=>f(q,s).catch(e=>{console.error(e);s.status(500).json({error:e.message})});
app.get('/api/models',wrap(async(q,s)=>{
 const w=[],p=[];
 if(q.query.series&&q.query.series!=='All'){p.push(q.query.series);w.push(`series=$${p.length}`)}
 if(q.query.search){p.push(`%${q.query.search}%`);w.push(`(name ILIKE $${p.length} OR engine ILIKE $${p.length} OR powertrain ILIKE $${p.length} OR drivetrain ILIKE $${p.length})`)}
 if(q.query.powertrain){p.push(q.query.powertrain);w.push(`powertrain=$${p.length}`)}
 if(q.query.drivetrain){p.push(q.query.drivetrain);w.push(`drivetrain=$${p.length}`)}
 s.json((await pool.query(`SELECT * FROM porsche_models ${w.length?'WHERE '+w.join(' AND '):''} ORDER BY id`,p)).rows)}));
app.get('/api/models/:slug',wrap(async(q,s)=>{const r=await pool.query('SELECT * FROM porsche_models WHERE slug=$1',[q.params.slug]);r.rows[0]?s.json(r.rows[0]):s.status(404).json({error:'Not found'})}));
app.get('/api/builds',wrap(async(q,s)=>s.json((await pool.query('SELECT b.*,m.name model_name FROM saved_builds b JOIN porsche_models m ON m.slug=b.model_slug ORDER BY b.id DESC')).rows)));
app.post('/api/builds',wrap(async(q,s)=>{const {model_slug,paint,wheel,name}=q.body;
 if(!model_slug||!paint||!wheel)return s.status(400).json({error:'model_slug, paint, wheel required'});
 s.status(201).json((await pool.query('INSERT INTO saved_builds(model_slug,paint,wheel,name) VALUES($1,$2,$3,$4) RETURNING *',[model_slug,paint,wheel,name||'My Porsche'])).rows[0])}));
app.delete('/api/builds/:id',wrap(async(q,s)=>{await pool.query('DELETE FROM saved_builds WHERE id=$1',[q.params.id]);s.json({ok:true})}));
app.listen(process.env.PORT||5000,()=>console.log('API on :'+(process.env.PORT||5000)));
