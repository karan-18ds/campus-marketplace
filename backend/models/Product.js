import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    category: {
      type: String,
    },

    estimatedPrice: {
      type: String,
    },

    condition: {
      type: String,
    },

    tags: [
      {
        type: String,
      },
    ],

    imageUrl: {
      type: String,
    },

    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    semester: {
      type: Number,
    },

    course: {
      type: String,
    },

    college: {
      type: String,
    },
  },

  {
    timestamps: true,
  }
);

const Product =
  mongoose.model(
    "Product",
    productSchema
  );

export default Product;