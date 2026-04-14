import express from 'express';
import session from 'express-session';
import mongoose from 'mongoose';
import userRouter from './routes/userRouter.js';
import FileStore from 'session-file-store';
import cookieParser from "cookie-parser";
import { isAuthenticated, isNotAuthenticated } from "./middlewares/auth.middleware.js";

// 🔥 passport
import passport from "passport";
import initializePassport from "./config/passport.config.js";

// 🔥 path
import path from "path";
import { fileURLToPath } from "url";

const app = express(); // 🔥 PRIMERO CREAR APP

// ==============================
// PATH FIX
// ==============================
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ==============================
// CONEXIÓN A MONGO
// ==============================
const uri = 'mongodb+srv://fortezapedro1c_db_user:pedro123@cluster0.bs9ajtc.mongodb.net/class-zero?retryWrites=true&w=majority';

mongoose.connect(uri)
  .then(() => console.log('Conectado exitosamente a MongoDB'))
  .catch(err => console.error('Error al conectar a MongoDB:', err));

// ==============================
// MIDDLEWARES
// ==============================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); // 🔥 ACÁ VA

// ==============================
// SESSION
// ==============================
const FileStoreSession = FileStore(session);

app.use(session({
  store: new FileStoreSession({
    path: './src/sessions',
  }),
  secret: 'secretCoder',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true
  }
}));

// ==============================
// PASSPORT
// ==============================
initializePassport();
app.use(passport.initialize());
app.use(passport.session());

// ==============================
// STATIC
// ==============================
app.use(express.static(path.join(__dirname, "../public")));

// ==============================
// 🔒 PROTECCIÓN DE VISTAS
// ==============================
app.get("/profile.html", isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, "../public/profile.html"));
});

app.get("/login.html", isNotAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, "../public/login.html"));
});

app.get("/register.html", isNotAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, "../public/register.html"));
});

// ==============================
// ROUTES API
// ==============================
app.use('/api/users', userRouter);

// ==============================
// SERVER
// ==============================
const PORT = 8080;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});