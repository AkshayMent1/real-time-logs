const mongoose = require('mongoose');
const { Schema } = mongoose;

const LogSchema = new Schema({
  timestamp: { type: Date, default: Date.now, index: true },
  level: { type: String, enum: ['INFO','WARN','ERROR'], index: true },
  service: { type: String, enum: ['auth','payments','notifications'], index: true },
  message: { type: String }
});

module.exports = mongoose.model('Log', LogSchema);
