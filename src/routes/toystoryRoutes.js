import express from "express";
import { getAllPersonagens, getPersonagensId, createPersonagem, deletePersonagem } from "../controllers/toystoryController.js";

const router = express.Router();

router.get("/", getAllPersonagens);
router.get("/:id", getPersonagensId)
router.post("/", createPersonagem)
router.delete("/:id", deletePersonagem)

export default router