const mongoose = require('mongoose');

async function connect() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('connnet db thành công')
    } catch (error) {
        console.log('connnet db thất bại')
    }
}
module.exports = { connect }