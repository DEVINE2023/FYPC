const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(
           "mongodb+srv://aashutoshpoudel8:wCTHXm6HYOwIZUyv@cluster75900.l6hky0d.mongodb.net/",
            { useNewUrlParser: true, useUnifiedTopology: true }
        );
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error('MongoDB connection error:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
