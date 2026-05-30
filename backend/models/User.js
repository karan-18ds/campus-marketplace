import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // Basic Info
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    phone: {
  type: String,
  required: true,
},


    // College Info
    college: {
      type: String,
      required: true,
    },

    department: {
      type: String,
    },

    course: {
      type: String,
    },


    semester: {
      type: Number,
    },

    year: {
      type: Number,
    },

    // Marketplace Role
    role: {
      type: String,
      enum: ["student", "seller", "admin"],
      default: "student",
    },

    // Seller Stats
    sellerRating: {
      type: Number,
      default: 0,
    },

    totalSales: {
      type: Number,
      default: 0,
    },

    // Verification
    isVerified: {
      type: Boolean,
      default: false,
    },

    // Wishlist
    wishlist: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
    ],

    // Saved Academic Resources
    savedResources: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "AcademicResource",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;