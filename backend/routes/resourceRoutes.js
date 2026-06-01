import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  uploadResource,
  getResources,
} from "../controllers/resourceController.js";

import upload
from "../middleware/uploadMiddleware.js";

const router =
  express.Router();

router.post(
  "/",
  protect,
  upload.single("pdf"),
  uploadResource
);

router.get(
  "/",
  protect,
  getResources
);

export default router;