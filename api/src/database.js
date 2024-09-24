const mongoose = require('mongoose');
const URI = process.env.MONGODB_URI;

mongoose.set('debug', true);

const connectDB = async () => {
  try {
    await mongoose.connect(URI);
    console.log('Conectado ao DB - localhost');
  } catch (err) {
    console.error(err);
  }
};
connectDB();
