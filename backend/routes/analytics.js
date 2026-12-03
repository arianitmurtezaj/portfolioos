import { Router } from "express";

const router = Router();

// Beskyttede routes; statistik er endnu ikke implementeret.
router.get("/summary", (req, res) => {
  res.status(501).json({ error: "Not implemented yet" });
});

router.get("/countries", (req, res) => {
  res.status(501).json({ error: "Not implemented yet" });
});

router.get("/projects", (req, res) => {
  res.status(501).json({ error: "Not implemented yet" });
});

export default router;
