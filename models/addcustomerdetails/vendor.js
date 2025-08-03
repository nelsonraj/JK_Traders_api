const mongoose = require('mongoose');
const Schema = mongoose.Schema;

let LevelWiseThemeSchema = new mongoose.Schema({
    gradeid: Number,
    theme: String,
    levelid : { type: Schema.ObjectId, ref: 'levels' },
    created_at: Date,
    modified_at: Date,
    statusflag: String
})

module.exports = mongoose.model('levelwisethemes', LevelWiseThemeSchema);