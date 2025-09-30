import {Router} from "express";
import {login, logout, register} from "../controllers/auth.controller.js";

const router = Router();

// Example auth route
router.post("/login", login);
router.post("/register", register);
router.post("/logout", logout);

const authRoutes = router;

export default authRoutes;
