const express = require('express');
const{pool}= require('pg');
const cors = require ('cors');
require('dotenv').config();

const app = express();
const  pool =new pool({
    connectionString : process.env.DATABASE_URL,
    SSL..{
        rejectUnaudhorized : false
    } 
});

app.get('/',(req,res)=>{
    try{
    res.json('Welcome');
    }catch(err){
        res.status(500).json({error:err.message});
    }
});

app.get('/reg',async(req,res)=>{
    try{
        const result = await pool.query('select * from regions');
    res.json(result.rows);
    }catch(err){
        res.status(500).json({error:err.message});
    }
});

app.listen(3000,()=>{
    console.log('SERVER IS RUNNING ON PORT 3000');
});