import express from "express";

import imageUpload
from "../middleware/imageUploadMiddleware.js";

import {
  generateListing,
} from "../controllers/aiController.js";

const router = express.Router();

router.post(
  "/generate-listing",
  imageUpload.single("image"),
  generateListing
);

export default router;