const mongoose = require('mongoose');

const bicycleSchema = new mongoose.Schema({
    bicyclename: String,
    price: String,
    model: String,
    imageURL: String,
    type: String,
},{
    timestamps: true
});

module.exports = mongoose.model('bicycle', bicycleSchema);