const mongoose = require('mongoose');

const bicycleSchema = new mongoose.Schema({
    bicyclename: String,
    price: String,
    model: String
    //TODO: Image upload
});

module.exports = mongoose.model('bicycle', bicycleSchema);