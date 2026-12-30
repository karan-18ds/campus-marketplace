import mongoose from "mongoose";

const id = (ref) => ({ type: mongoose.Schema.Types.ObjectId, ref, required: true });

const purchaseSchema = new mongoose.Schema(
  {
    buyer: id("User"),
    resource: id("Resource"),
    amount: { type: Number, required: true },
    orderId: { type: String, required: true, unique: true },
    paymentId: String,
    status: { type: String, enum: ["created", "paid"], default: "created" },
  },
  { timestamps: true }
);

export default mongoose.model("Purchase", purchaseSchema);
