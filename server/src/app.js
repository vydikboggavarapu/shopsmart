const express = require('express')
const cors = require('cors');
require('dotenv').config();

const app = express();

//Middleware
app.use(cors({origin: process.env.CLIENT_URL, credentials: true}));
app.use(express.json());

//Health check
app.get('/api/health', (req,res)=>{
    res.json({status: 'OK', message: 'ShopSmart API runing' });
});

module.exports = app;