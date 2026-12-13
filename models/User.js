const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type:String,
        requried: true,
        unique: true,
    },
    password: {
        type: String,
        requried: true,
    },
});

const User = mongoose.model('User', userSchema);
module.exports = User;