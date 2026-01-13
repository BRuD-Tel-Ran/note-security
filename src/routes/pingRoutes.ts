import { Router } from "express";

const router = Router();

router.post("/ping", (req, res) => {
    const { ping, pong } = req.body;

    res.json({
        ping: ping.split("").reverse().join(""),
        pong
    });
});

router.post("/pong", (req, res) => {
    const { ping, pong } = req.body;

    res.json({
        ping,
        pong: pong.split("").reverse().join("")
    });
});

export default router;