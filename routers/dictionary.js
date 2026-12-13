const express = require('express');
const Item = require('../models/Item');
const User = require('../models/User');
const bcrypt = require('bcrypt');
const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;
const mainLayout = '../views/layouts/mainLayoutLogin'

const router = express.Router();

/**
 * Check Login
 * 근데 이렇게 되면 토큰 발급받으면 다른 사용자 접근이 가능해짐;;
 * must be modified
 */
const checkLogin = (req, res, next) => {
    const token = req.cookies.token;
    if(!token) {
        return res.redirect('/login');
    }
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.userId = decoded.id;
        return next();
    } catch(error) {
        return res.redirect('/login');
    }
};

/**
 * GET /:username/items
 * DB 스키마에서 username을 이용하여 값 검색
 * */ 
router.get('/:username/items', checkLogin, asyncHandler(async(req, res) => {
    const locals = {title: '목록 - 새로쓰는 단어 사전', username: req.cookies.username}
    const items = await Item.find({username: req.cookies.username});
    res.render('items', {items : items, locals, layout:mainLayout});
}));


/**
 * GET /add
 * POST /add
 * 쿠키 값을 통해 username 저장하고 ejs로 넘겨서 그걸로 찾아가면 될듯?
 */
router.route('/:username/add')
    .get(checkLogin, (req , res) => {
        const locals = {title: '내용 추가', username: req.cookies.username}
        res.render('add', {locals, layout:mainLayout});
    })
    .post(checkLogin, asyncHandler(async(req, res) => {
        const {title, phase, command, tag, source_uri} = req.body;
        if ( !title || !phase || !command) {
            return res.status(400).send("필수 값이 입력되지 않았습니다.");
        }

        const item = await Item.create({
            title: title,
            phase: phase,
            command: command,
            username: req.cookies.username,
            tag: tag || '',
            source_uri: source_uri || '',
        });

        res.redirect(`/${req.cookies.username}/items`);
    }))


// GET '/edit/:id'
// UPDATE '/edit/:id'
router.route('/:username/edit/:_id')
    .get(checkLogin, asyncHandler(async(req, res) => {
        const locals = {title: "수정 페이지", username: req.cookies.username};
        const data = await Item.findOne({_id: req.params._id});
        res.render('edit', {locals, data, layout:mainLayout});
    }))
    .put(checkLogin, asyncHandler(async(req, res) => {
        await Item.findByIdAndUpdate(req.params._id, {
            title: req.body.title,
            phase: req.body.phase,
            command: req.body.command,
            tag: req.body.tag || '',
            source_uri: req.body.source_uri || '',
        });

        res.redirect(`/${req.cookies.username}/items`);
        })
    );

/**
 * DELETE /:username/delete/:_id
 * 요소 찾아서 삭제함 _id로 찾아서 삭제 DB에 중복되는 id는 없으니까~
 */
router.delete('/:username/delete/:_id', checkLogin, asyncHandler(async(req, res) => {
    await Item.findByIdAndDelete(req.params._id);
    res.redirect(`/${req.cookies.username}/items`);
}));

/**
 * GET /:username/search/:tag
 * 태그를 이용한 검색
 */
router.post('/:username/search', checkLogin, asyncHandler(async(req, res)=> {
    const locals = {title: '검색 결과', username: req.cookies.username}
    const items = await Item.find({username: req.cookies.username, tag: req.body.tag});
    // 매칭되는 결과를 찾을 때 없으면 빈 문자열 반환 때문에 배열길이 확인해서 조건 검사함. AI 도움을 받음.
    if (items.length === 0){
        return res.render('noresult', {locals, layout:mainLayout});
    }
    res.render('search', {items : items, locals, layout:mainLayout});
}));

module.exports = router;