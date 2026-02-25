const express = require('express');
const router = express.Router();
const {userRegister} = require('../controller/usercontroller');
const {isAuth} = require('../middlware/auth');
const passport = require('../db/passport');
router.get("/", (req, res) => {
  res.render("index");
});

router.get("/register",(req,res)=>{
	res.render("pages/register");
})
router.get('/addblog',(req,res)=>{
  res.render('pages/addblogs');
});
router.post("/register",userRegister);
router.get("/login",(req,res)=>{
	res.render("pages/login");
})

router.post(
  '/login',
  passport.authenticate('local', {
    successRedirect: '/dashboard',
    failureRedirect: '/login'
  })
);

router.get("/blogs",(req,res)=>{
	res.render("pages/blogs");
})

router.get("/dashboard",isAuth,(req,res)=>{
	res.render("pages/dashboard");
})

module.exports = router;