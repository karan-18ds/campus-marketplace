import crypto from "crypto";
import Razorpay from "razorpay";
import Resource from "../models/Resource.js";
import Purchase from "../models/Purchase.js";
import cloudinary from "../config/cloudinary.js";

const findResource = (req) =>
  Resource.findOne({ _id: req.params.id, college: req.user.college });

export const createOrder = async (req, res) => {
  const resource = await findResource(req);
  if (!resource) return res.status(404).json({ message: "Resource not found" });

  const owned =
    resource.uploadedBy.equals(req.user._id) ||
    (await Purchase.exists({ buyer: req.user._id, resource: resource._id, status: "paid" }));
  if (owned || !resource.price)
    return res.status(400).json({ message: "No payment needed" });

  const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
  // amount comes from the database, never from the browser
  const order = await razorpay.orders.create({
    amount: resource.price * 100, // paise
    currency: "INR",
  });
  await Purchase.create({
    buyer: req.user._id,
    resource: resource._id,
    amount: resource.price,
    orderId: order.id,
  });

  res.status(201).json({
    key: process.env.RAZORPAY_KEY_ID,
    orderId: order.id,
    amount: order.amount,
  });
};

export const verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(String(razorpay_signature));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b))
    return res.status(400).json({ message: "Payment verification failed" });

  const purchase = await Purchase.findOneAndUpdate(
    { orderId: String(razorpay_order_id), buyer: req.user._id },
    { status: "paid", paymentId: razorpay_payment_id },
    { new: true }
  );
  if (!purchase) return res.status(404).json({ message: "Order not found" });
  res.json({ success: true });
};

export const downloadResource = async (req, res) => {
  const resource = await findResource(req);
  if (!resource) return res.status(404).json({ message: "Resource not found" });

  const allowed =
    !resource.price ||
    resource.uploadedBy.equals(req.user._id) ||
    (await Purchase.exists({ buyer: req.user._id, resource: resource._id, status: "paid" }));
  if (!allowed) return res.status(403).json({ message: "Purchase required" });

  await Resource.updateOne({ _id: resource._id }, { $inc: { downloads: 1 } });

  // link expires after 5 minutes
  const url = resource.publicId
    ? cloudinary.utils.private_download_url(resource.publicId, "", {
        resource_type: "raw",
        type: "authenticated",
        attachment: true,
        expires_at: Math.floor(Date.now() / 1000) + 300,
      })
    : resource.pdfUrl; // old public uploads
  res.json({ url });
};
