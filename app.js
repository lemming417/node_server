const express = require('express');
const connectDB = require('./config/db');
const methodOverride = require('method-override');
const cookieParser = require('cookie-parser');
const expressLayout = require('express-ejs-layouts');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

//DB 연결
connectDB();

//view 설정
app.use(expressLayout);
app.set('view engine', 'ejs');
app.set('views', './views');

//미들웨어 등록
app.use(cookieParser());

app.use(express.static("./public"));
app.use(methodOverride("_method"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//라우팅 설정
app.use('/', require('./routers/dictionary'));
app.use('/', require('./routers/login'))


app.listen(port, () => {
    console.log(`App is listening on port ${port}`);
})