const blogcontroller = require('../controller/blogcontroller');
const express = require('express');
const router = express.Router();
const {isAuth} = require('../middlware/auth');
const {singleblog} = require('../controller/blogcontroller');

router.get('/blogs',singleblog);

router.post('/addblog',isAuth,blogcontroller.addblog);

module.exports = router;