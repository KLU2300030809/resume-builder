import express from "express";
import protect from "../middlewares/authMiddleware.js";
import upload from "../configs/multer.js";
import {
  createResume,
  updateResume,
  getAllUserResumes,
  getResumeById,
  getPublicResumeById,
  deleteResume,
} from "../controllers/resumeController.js";
import { enhanceProfessionalSummary } from "../utils/googleAIHelper.js";
const resumeRouter = express.Router();

resumeRouter.post("/create", protect, upload.single("resumeFile"), createResume);
resumeRouter.put("/update", protect, upload.single("resumeFile"), updateResume);
// routes/resumeRoutes.js


resumeRouter.get("/user", protect, getAllUserResumes);
resumeRouter.get("/get/:resumeId", protect, getResumeById);
resumeRouter.get("/public/:resumeId", getPublicResumeById);
resumeRouter.delete("/delete/:resumeId", protect, deleteResume);

export default resumeRouter;
