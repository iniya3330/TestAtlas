const express=require('express')
const mongoose=require('mongoose')
require('dotenv').config()

const  app=express();
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Atlass connected")
})
.catch((err)=>{
    console.log(err)
})

app.listen(process.env.port || 5000,()=>{
  console.log("Running")
})

  
