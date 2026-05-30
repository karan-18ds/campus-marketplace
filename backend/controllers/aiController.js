import openai from "../utils/openai.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

// Upload image to Cloudinary
const streamUpload = (buffer) => {
  return new Promise((resolve, reject) => {

    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "college-marketplace",
      },

      (error, result) => {
        if (result) {
          resolve(result);
        } else {
          reject(error);
        }
      }
    );

    streamifier
      .createReadStream(buffer)
      .pipe(stream);
  });
};

export const generateListing = async (req, res) => {

  try {

    // Check image
    if (!req.file) {
      return res.status(400).json({
        message: "No image uploaded",
      });
    }

    // Upload image to Cloudinary
    const uploadedImage =
      await streamUpload(req.file.buffer);

    const imageUrl =
      uploadedImage.secure_url;

    // AI Request
    const response =
      await openai.chat.completions.create({

        model: "openai/gpt-4o-mini",

        temperature: 0.2,

        extraHeaders: {
          "HTTP-Referer":
            "http://localhost:5173",

          "X-Title":
            "AI College Marketplace",
        },

        messages: [
          {
            role: "system",

            content: `
You are an AI marketplace assistant for an Indian college resale platform.

Analyze the uploaded product image carefully.

Return ONLY valid JSON in this exact format:

{
  "title": "string",
  "category": "string",
  "estimatedPrice": "₹500 - ₹1000",
  "description": "string",
  "condition": "New | Like New | Used - Good | Used - Acceptable",
  "tags": ["tag1", "tag2"]
}

Rules:
- estimatedPrice is REQUIRED
- condition is REQUIRED
- Use realistic Indian second-hand resale pricing
- Never leave fields empty
- Do NOT return markdown
- Do NOT return explanation
`,
          },

          {
            role: "user",

            content: [
              {
                type: "text",

                text:
                  "Analyze this product image and generate marketplace listing",
              },

              {
                type: "image_url",

                image_url: {
                  url: imageUrl,
                },
              },
            ],
          },
        ],
      });

    // AI Response
    const aiResult =
      response.choices[0].message.content;

    console.log("AI RAW RESPONSE:");
    console.log(aiResult);

    // Clean AI response
    const cleanedResult = aiResult
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // Parse JSON
    let parsedResult;

    try {

      parsedResult =
        JSON.parse(cleanedResult);

    } catch (parseError) {

      console.log("JSON Parse Error:");
      console.log(parseError);

      return res.status(500).json({
        message: "Invalid AI JSON response",
      });
    }

    // Fallback values
    if (!parsedResult.estimatedPrice) {
      parsedResult.estimatedPrice =
        "₹500 - ₹1500";
    }

    if (!parsedResult.condition) {
      parsedResult.condition =
        "Used - Good";
    }

    // Final response
    res.status(200).json({
      imageUrl,

      ...parsedResult,
    });

  } catch (error) {

    console.log("AI ERROR:");
    console.log(error);

    res.status(500).json({
      message: "AI generation failed",

      error: error.message,
    });
  }
};