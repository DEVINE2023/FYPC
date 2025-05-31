const mongoose = require('mongoose');

const rentalSchema = new mongoose.Schema({
    time: String,
    price: String,
    model: String
});

module.exports = mongoose.model('rental', rentalSchema);