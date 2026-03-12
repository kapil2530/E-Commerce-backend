
const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  userId:String,
  items:Array
},{timestamps:true});

module.exports = mongoose.model("Cart",cartSchema);
