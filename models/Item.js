const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    // 단어
    title: {
        type: String,
        required: true,
    },
    // 단계
    phase: {
        type: String,
        required: true,
    },
    // 명령어 or 설명
    command: {
        type: String,
        required: true,
    },
    //사용자 구분
    username: {
        type:String,
        required:true,
    },
    // tag
    tag: {
        type: String,
        default:'',
    },
    //URL
    source_uri: {
        type: String,
        default:"",
    },
});

const Item = mongoose.model('Itme', itemSchema);
module.exports = Item;