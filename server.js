import express from 'express';
import userRoute from './routes/userRoute.js'
import productRoute from './routes/productRoute.js'
import cartRoute from './routes/cartRoute.js'
import orderRoute from './routes/orderRoute.js'
// const express = require("express");
import 'dotenv/config';
import cors from "cors";
import connectDB from './database/db.js';
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
// app.use(cors({
//     origin:'http://localhost:5173',
//     credentials:true 
// }))
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://e-kart-frontend-l2oh-git-main-mohit-s-projects-f3c19b78.vercel.app"
    ],
    credentials: true
  })
);
app.use('/api/v1/user',userRoute);
app.use('/api/v1/product',productRoute)
app.use('/api/v1/cart',cartRoute);
app.use('/api/v1/orders',orderRoute);
// console.log("SECRET_KEY =", process.env.SECRET_KEY);
app.listen(PORT,()=>{
    connectDB();
    console.log(`Sever is listening at port: ${PORT}`);
})