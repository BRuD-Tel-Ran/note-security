import { Router } from "express";
import { users } from "../model/users.js";
import JwtUtil from "../security/JwtUtil.js";

const router = Router();

// SIGN UP
router.post("/sign_up", (req, res) => {
    const { username, password, role } = req.body;

    const exists = users.find(u => u.username === username);
    if (exists) {
        return res.status(409).json({ error: "Account already exists" });
    }

    users.push({ username, password, role });
    res.sendStatus(204);
});

// SIGN IN
router.post("/sign_in", (req, res) => {
    const { username, password } = req.body;

    const user = users.find(
        u => u.username === username && u.password === password
    );

    if (!user) {
        return res.status(400).json({ error: "Wrong Credentials" });
    }

    const token = JwtUtil.getJWT(user.username, user.role);
    res.status(200).json({ access_token: token });
});

export default router;
