const mongoose = require('mongoose')

const connectionString='mongodb+srv://mani:mani@cluster0.9xxpi9a.mongodb.net/mock?appName=Cluster0'

mongoose.connect(connectionString).then(res=>{
    console.log("MongoDB Connected");
    
})
.catch(err=>{
    console.log("MongoDB connection error "+ err);
    
})