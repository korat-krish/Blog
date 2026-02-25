const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');
const usermodel = require('../model/usermodel');

// Local strategy (email + password)
passport.use(
  new LocalStrategy(
    { usernameField: 'email' }, // tell passport we use email
    async (email, password, done) => {
      try {
        const user = await usermodel.findOne({ email });
        if (!user) {
          return done(null, false, { message: 'Invalid email' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
          return done(null, false, { message: 'Invalid password' });
        }

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

// Store user id in session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Get user from id
passport.deserializeUser(async (id, done) => {
  try {
    const user = await usermodel.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

module.exports = passport;
