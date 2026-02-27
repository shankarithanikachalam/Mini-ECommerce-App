const express = require('express');
// const bodyParser = require('body-parser');
const cors = require('cors');
// const bcrypt = require('bcrypt');   
const dotenv = require('dotenv');
const path = require('path')
const connectDatabase = require('./config/connectDatabase');
dotenv.config({path:path.join(__dirname,'config','config.env')})
const app=express();

const products=require('./routes/product');
const orders=require('./routes/order');
connectDatabase();
app.use(express.json());
app.use(cors());
app.use('/api/v1/',products);
app.use('/api/v1/',orders);
app.use('/images', express.static(path.join(__dirname, 'images')));

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT} in ${process.env.NODE_ENV} mode`);
});
