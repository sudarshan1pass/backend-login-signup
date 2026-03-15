const mongoose = require('mongoose');

const Signup = mongoose.Schema({
    FullName: { type: String, required: true,trim:true },
    email: { type: String, required: true,trim:true },
    Phone: { type: Number, required: true,trim:true },
     Password: { type: String, required: true,trim:true },
    role: { type: String, em:["Student","Admin"] }
});

module.exports = mongoose.model('createSignup',Signup );
