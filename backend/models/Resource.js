import mongoose from "mongoose";

const resourceSchema =
  new mongoose.Schema(

    {
      title: {
        type: String,
        required: true,
      },

      description: {
        type: String,
      },

      semester: {
        type: Number,
        required: true,
      },

      subject: {
        type: String,
        required: true,
      },

      department: {
        type: String,
      },

      pdfUrl: {
        type: String,
        required: true,
      },

      uploadedBy: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref: "User",
      },

      college: {
        type: String,
      },

      downloads: {
        type: Number,
        default: 0,
      },
    },

    {
      timestamps: true,
    }
  );

export default mongoose.model(
  "Resource",
  resourceSchema
);