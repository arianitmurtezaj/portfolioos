import { Router } from "express";

const router = Router();

// Planlagt: registrér et besøg uden at gemme rå IP-adresser.
router.post("/", (req, res) => {
  res.status(501).json({ error: "Not implemented yet" });
});

export default router;
