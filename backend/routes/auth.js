import { Router } from "express";

const router = Router();

// Placeholders: ingen brugere, sessioner eller passwords behandles endnu.
router.post("/login", (req, res) => {
  res.status(501).json({ error: "Not implemented yet" });
});

router.post("/logout", (req, res) => {
  res.status(501).json({ error: "Not implemented yet" });
});

router.get("/me", (req, res) => {
  res.status(501).json({ error: "Not implemented yet" });
});

export default router;
