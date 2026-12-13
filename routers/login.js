const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const jwtScret = process.env.JWT_SECRET;
const mainLayout = '../views/layouts/mainLayout'
const mainLayout2 = '../views/layouts/mainLayout2'

/**
 * GET /, /index
 * 메인 페이지
 * 밑에 SPA 설정 때문에 여기에 메인 페이지 생성.
 */
router.get(['/', '/index'], (req, res) => {
    const locals = {title: "새로쓰는 단어 사전", username: req.cookies.username};
    if(req.cookies.token){
        return res.render('index', {layout: mainLayout2, locals});
    }
    res.render('index1', {layout: mainLayout, locals});
})  

/**
 * GET /login
 * 로그인 페이지로 이동
 * POST /login
 * 로그인 요청
 */
router.route('/login')
    .get((req, res) => {
        const locals = {title: '로그인 페이지'}
        res.render('login', {locals, layout: mainLayout});
    })
    .post(asyncHandler(async(req, res) => {
        const {username, password} = req.body;
        const user = await User.findOne({username});
        if (!user) {
            return res.status(401).json({message: "사용자나 비밀번호가 일치하지 않습니다."});
        }
        
        const isValidPassword = await bcrypt.compare(password, user.password);
        if(!isValidPassword) {
            return res.status(401).json({message: "사용자나 비밀번호가 일치하지 않습니다."});
        }
        const token = jwt.sign({id: user._id}, jwtScret);
        res.cookie("token", token, { httpOnly:true });
        res.cookie("username", username, {httpOnly: true});
        res.redirect(`/${username}/items`);
    }));

/**
 * GET /logout
 * 세션 쿠키 삭제
 */
router.get('/logout', (req, res) => {
    res.clearCookie("username");
    res.clearCookie("token");
    res.redirect('/');
});

/**
 * GET /register
 * 계정 생성 페이지
 * POST /register
 * 계정 생성
 */
router.route('/register')
    .get(asyncHandler(async(req, res) => {
        const locals = {title: "계정 생성 페이지"}
        res.render('register', {locals, layout: mainLayout});
    }))
    .post(asyncHandler(async(req, res) => {
        const existingUser = await User.findOne( { username: req.body.username });
        if (existingUser){
            return res.status(400).json({ message: '이미 있는 아이디입니다.'});
        }

        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        const user = await User.create({
            username: req.body.username,
            password: hashedPassword,
        });
        //res.json(`user created : ${user}`);
        res.redirect('/login');
    }));

/**
 * GET /:redirection
 * 원래는 /:변수 이용해서 받으려고 하니까 무한 리다이렉트가 걸림
 * AI에게 물어봐서 이렇게 처리해야 한다는 것을 알게 되었다.
 * SPA 보안 설정
 */
router.get('/{*splat}', (req, res) => {
    res.redirect('/');
});

module.exports = router;