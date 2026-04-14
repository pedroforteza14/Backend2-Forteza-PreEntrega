import { verifyToken } from "../utils/jwt.js";

// 🔐 PROTEGER RUTAS (requiere login)
export const isAuthenticated = (req, res, next) => {
  try {
    const token = req.cookies.currentUser;

    if (!token) {
      return res.redirect("/login.html");
    }

    const user = verifyToken(token);
    req.user = user;

    next();

  } catch (error) {
    return res.redirect("/login.html");
  }
};

// 🚫 BLOQUEAR SI YA ESTÁ LOGUEADO
export const isNotAuthenticated = (req, res, next) => {
  const token = req.cookies.currentUser;

  if (token) {
    return res.redirect("/profile.html");
  }

  next();
};

// 🔥 PARA API (no redirige, devuelve JSON)
export const authToken = (req, res, next) => {
  try {
    const token = req.cookies.currentUser;

    if (!token) {
      return res.status(401).json({
        status: "error",
        message: "No logueado"
      });
    }

    const user = verifyToken(token);
    req.user = user;

    next();

  } catch (error) {
    return res.status(401).json({
      status: "error",
      message: "Token inválido"
    });
  }
};