import Resource from "../models/Resource.js";
import Purchase from "../models/Purchase.js";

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

              resource_type: "raw",
              type: "authenticated",
              public_id: `${Date.now()}.pdf`,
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

      const price = Number(req.body.price || 0);
      if (!Number.isInteger(price) || price < 0 || price > 5000) {
        return res.status(400).json({ message: "Price must be 0 to 5000 rupees" });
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

          publicId: uploadedFile.public_id,

          price,

          uploadedBy:
            req.user._id,

          college:
            req.user.college,
        });

      res.status(201).json({ _id: resource._id });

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

      const bought = await Purchase.find({
        buyer: req.user._id,
        status: "paid",
      }).distinct("resource");
      const boughtIds = new Set(bought.map(String));

      // never send the file link in the list
      res.status(200).json(
        resources.map((r) => {
          const { pdfUrl, publicId, ...safe } = r.toObject();
          const owned =
            boughtIds.has(String(r._id)) ||
            String(r.uploadedBy?._id) === String(req.user._id);
          return { ...safe, owned };
        })
      );

    } catch (error) {

      res.status(500).json({
        message:
          "Failed to fetch resources",
      });
    }
  };