import Resource from "../models/Resource.js";

import cloudinary from "../config/cloudinary.js";

import streamifier from "streamifier";

// Upload PDF to Cloudinary
const streamUpload =
  (buffer) => {

    return new Promise(
      (resolve, reject) => {

        const stream =
          cloudinary.uploader.upload_stream(

            {
              folder:
                "academic-resources",

              resource_type:
                "raw",
            },

            (error, result) => {

              if (result)
                resolve(result);

              else reject(error);
            }
          );

        streamifier
          .createReadStream(buffer)
          .pipe(stream);
      }
    );
  };

// Upload Resource
export const uploadResource =
  async (req, res) => {

    try {

      console.log("BODY:", req.body);
      console.log("FILE:", req.file);
      console.log("USER:", req.user);

      if (!req.file) {

        return res.status(400).json({
          message:
            "No PDF uploaded",
        });
      }

      // Upload PDF
      const uploadedFile =
        await streamUpload(
          req.file.buffer
        );

      // Save Resource
      const resource =
        await Resource.create({

          title:
            req.body.title,

          description:
            req.body.description,

          semester:
            req.body.semester,

          subject:
            req.body.subject,

          department:
            req.body.department,

          pdfUrl:
            uploadedFile.secure_url,

          uploadedBy:
            req.user._id,

          college:
            req.user.college,
        });

      res.status(201).json(
        resource
      );

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message:
          "Upload failed",
      });
    }
  };

// Get All Resources
export const getResources =
  async (req, res) => {

    try {

      const resources =
  await Resource.find({
    college: req.user.college,
  }).populate(
    "uploadedBy",
    "name"
  )

        .sort({
          createdAt: -1,
        });

      res.status(200).json(
        resources
      );

    } catch (error) {

      res.status(500).json({
        message:
          "Failed to fetch resources",
      });
    }
  };