import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  uploadResource,
  getResources,
} from "../controllers/resourceController.js";

import upload
from "../middleware/uploadMiddleware.js";

import {
  createOrder,
  verifyPayment,
  downloadResource,
} from "../controllers/paymentController.js";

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

router.post("/verify-payment", protect, verifyPayment);
router.post("/:id/order", protect, createOrder);
router.get("/:id/download", protect, downloadResource);

export default router;