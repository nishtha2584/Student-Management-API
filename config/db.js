const mongoose = require('mongoose');

const connectDB = async () =>{
    try{
        await mongoose.connect('mongodb://127.0.0.1:27017/vvwu', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('MongoDB Conected');
    } catch(err){
        console.error('MongoDB connection failed', err);
        process.exit(1);
    }
};
module.exports = connectDB;