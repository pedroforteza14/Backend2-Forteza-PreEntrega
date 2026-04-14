import { Router } from "express";
import userModel from "../models/userModel.js";
import passport from "passport";
import { authToken } from "../middlewares/auth.middleware.js";
import { generateToken } from "../utils/jwt.js";

const router = Router();

// ==============================
// GET ALL USERS
// ==============================
router.get("/", async (req, res) => {
  try {
    const result = await userModel.find();

    res.send({
      status: "success",
      payload: result
    });

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: error.message
    });
  }
});

// ==============================
// REGISTER
// ==============================
router.post(
  "/register",
  passport.authenticate("register", {
    failureRedirect: "/register.html"
  }),
  (req, res) => {
    res.send(`
      <h2>Usuario registrado correctamente ✅</h2>
      <script>
        setTimeout(() => {
          window.location.href = "/login.html";
        }, 1500);
      </script>
    `);
  }
);

// ==============================
// LOGIN (JWT)
// ==============================
router.post(
  "/login",
  passport.authenticate("login", {
    failureRedirect: "/login.html"
  }),
  (req, res) => {

    const token = generateToken(req.user);

    res.cookie("currentUser", token, {
      httpOnly: true
    });

    res.redirect("/profile.html");
  }
);

// ==============================
// LOGOUT (JWT)
// ==============================
router.get("/logout", (req, res) => {
  res.clearCookie("currentUser");
  res.redirect("/login.html");
});

// ==============================
// CURRENT USER (JWT)
// ==============================
router.get("/current", authToken, (req, res) => {
  res.json({
    user: req.user
  });
});

// ==============================
// DELETE ALL USERS 🔥
// ==============================
router.delete("/", async (req, res) => {
  try {
    await userModel.deleteMany({});
    res.send("Todos los usuarios eliminados");
  } catch (error) {
    res.status(500).send({
      status: "error",
      message: error.message
    });
  }
});

export default router;