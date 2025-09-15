import mongoose from 'mongoose';


// connect to mongodb
export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_CONNECTIONSTRING);
    console.log('MongoDB Connected');
  } catch (err) {
    console.error('MongoDB Connection Error: ', err);
    process.exit(1); // exit with error
  }
};