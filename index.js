const express = require('express');
const session = require('express-session');
const passport = require('./db/passport');
const db=require('./db/connect');
// const router = require('./routes/userroute');
// const userroute = require('./routes/userroute');
// const indexRoutes = require("./routes/userroute");
const userroutes = require("./routes/userroute");
const blogroutes = require("./routes/blogRoute");
const app = express();
db();
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: 'mysecretkey',
    resave: false,
    saveUninitialized: false
  })
);
app.use(passport.initialize());
app.use(passport.session());

// app.use(indexRoutes);
app.use('/dashboard',userroutes);
app.use('/dashboard',blogroutes);
app.use('/',blogroutes);
const PORT = 3005;
app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`);
});