import express from "express";
import {
  createApplication,
  getApplications,
  updateApplication,
  deleteApplication,
} from "../controllers/applicationController.js";
import upload from "../config/multer.js";

const router = express.Router();

// CREATE with file upload
router.post("/", upload.single("resume"), createApplication);

// GET all + search
router.get("/", getApplications);

// UPDATE
router.put("/:id", updateApplication);

// DELETE
router.delete("/:id", deleteApplication);

export default router;