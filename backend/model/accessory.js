const mongoose = require('mongoose');


const accessorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true }, 
  imageURL: { type: String, required: false },
});

module.exports = mongoose.model('accessory', accessorySchema);
