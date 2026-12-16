const mongoose = require('mongoose');

async function connectDB() {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/dashboard';
    try {
        await mongoose.connect(uri);
        console.log('✅ MongoDB Connected:', uri);
        console.log('🧭 MongoDB Compass URI: mongodb://127.0.0.1:27017');
    } catch (err) {
        console.error('❌ MongoDB Connection Failed:', err.message);
        process.exit(1);
    }
}

module.exports = connectDB;