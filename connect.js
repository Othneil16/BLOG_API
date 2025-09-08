// Require mongoose;

const mongoose = require('mongoose');

const connectDb = async()=>{
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log(`Connection to database is successfully established`);
  } catch (error) {
    console.error("Error "+error.message);
    throw new Error('Issue occurred while connecting to the database');
  };
};

exports.connectDb = connectDb;