import { Router } from "express";

const router = Router();

router.get("/health", (req, res) => {
    res.status(200).json({ status: "running" });
});

export default router;