const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    id: Number,
    stud_fname: String,
    stud_lame: String,
    stud_email: String
}, {collation: 'stud_master'});

module.exports = mongoose.model('Student', studentSchema)