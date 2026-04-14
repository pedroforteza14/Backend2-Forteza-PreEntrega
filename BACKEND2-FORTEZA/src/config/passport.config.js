import passport from "passport";
import local from "passport-local";
import userModel from "../models/userModel.js";
import { isValidPassword, createHash } from "../utils.js";

const LocalStrategy = local.Strategy;

const initializePassport = () => {

  // 🔐 LOGIN
  passport.use("login", new LocalStrategy(
    { usernameField: "email" },
    async (email, password, done) => {
      try {
        const user = await userModel.findOne({ email });

        if (!user) {
          return done(null, false);
        }

        if (!isValidPassword(user, password)) {
          return done(null, false);
        }

        return done(null, user);

      } catch (error) {
        return done(error);
      }
    }
  ));

  // 📝 REGISTER
passport.use("register", new LocalStrategy(
  { passReqToCallback: true, usernameField: "email" },
  async (req, email, password, done) => {
    try {
      const { first_name, last_name, age } = req.body;

      const exists = await userModel.findOne({ email });

      if (exists) {
        return done(null, false);
      }

      const newUser = {
        first_name,
        last_name,
        age,
        email,
        password: createHash(password)
      };

      const result = await userModel.create(newUser);

      return done(null, result);

    } catch (error) {
      return done(error);
    }
  }
));

  // 🧠 SESSION
  passport.serializeUser((user, done) => {
    done(null, user._id);
  });

  passport.deserializeUser(async (id, done) => {
    const user = await userModel.findById(id);
    done(null, user);
  });
};

export default initializePassport;