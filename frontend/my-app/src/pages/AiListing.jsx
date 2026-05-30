import { useState } from "react";
import axios from "axios";
import {
  Upload,
  Sparkles,
  Tag,
  IndianRupee,
  PackageCheck,
  Save,
} from "lucide-react";

const AiListing = () => {

  const [image, setImage] =
    useState(null);

  const [preview, setPreview] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [saving, setSaving] =
    useState(false);

  const [listing, setListing] =
    useState(null);

  // Handle Image Upload
  const handleImageChange = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    setImage(file);

    setPreview(
      URL.createObjectURL(file)
    );
  };

  // Generate AI Listing
  const handleGenerate = async () => {

    try {

      if (!image) {
        alert("Please upload image");
        return;
      }

      setLoading(true);

      const formData = new FormData();

      formData.append("image", image);

      const { data } = await axios.post(
        "https://campus-marketplace-ri6f.onrender.com/api/ai/generate-listing",

        formData,

        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      setListing(data);

    } catch (error) {

      console.log(error);

      alert("AI Generation Failed");

    } finally {

      setLoading(false);
    }
  };

  // // Save Product
  // const handleSaveProduct =
  //   async () => {

  //     try {

  //       setSaving(true);

  //       await axios.post(
  //         "http://localhost:5000/api/products",

  //         listing
  //       );

  //       alert(
  //         "Product Saved Successfully"
  //       );

  //     } catch (error) {

  //       console.log(error);

  //       alert(
  //         "Failed to Save Product"
  //       );

  //     } finally {

  //       setSaving(false);
  //     }
  //   };

  const handleSaveProduct =
  async () => {

    try {

      setSaving(true);

      // GET TOKEN
      const token =
        localStorage.getItem("token");

      // CHECK TOKEN
      if (!token) {

        alert("Please login first");

        return;
      }

      await axios.post(

        "https://campus-marketplace-ri6f.onrender.com/api/products",

        listing,

        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      alert(
        "Product Saved Successfully"
      );

    } catch (error) {

      console.log(error);

      alert(
        "Failed to Save Product"
      );

    } finally {

      setSaving(false);
    }
  };
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-950 text-white">

      {/* HERO */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-16">

          <div className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-500/30 px-5 py-2 rounded-full mb-6">

            <Sparkles size={18} />

            <span className="text-sm font-medium">
              AI Powered Marketplace
            </span>

          </div>

          <h1 className="text-6xl font-black leading-tight mb-6">

            AI Instant
            <span className="text-indigo-400">
              {" "}Listing
            </span>

          </h1>

          <p className="text-slate-300 text-lg max-w-2xl mx-auto">

            Upload any product image and let AI
            generate a complete marketplace listing
            instantly for college students.

          </p>

        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-10">

          {/* LEFT SIDE */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

            <h2 className="text-2xl font-bold mb-8">
              Upload Product Image
            </h2>

            {/* Upload Box */}
            <label className="border-2 border-dashed border-indigo-500/40 hover:border-indigo-400 transition-all duration-300 rounded-3xl p-10 flex flex-col items-center justify-center cursor-pointer bg-slate-900/50">

              <Upload
                size={50}
                className="text-indigo-400 mb-4"
              />

              <p className="text-lg font-semibold mb-2">
                Click to Upload
              </p>

              <p className="text-slate-400 text-sm">
                PNG, JPG, JPEG Supported
              </p>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />

            </label>

            {/* Preview */}
            {preview && (

              <div className="mt-8">

                <img
                  src={preview}
                  alt="Preview"
                  className="rounded-3xl w-full h-87.5 object-cover border border-white/10 shadow-xl"
                />

              </div>
            )}

            {/* Generate Button */}
            <button
              onClick={handleGenerate}

              className="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 py-4 rounded-2xl text-lg font-bold shadow-lg"
            >

              {loading
                ? "Generating AI Listing..."
                : "Generate AI Listing"}

            </button>

          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

            {!listing ? (

              <div className="h-full flex flex-col items-center justify-center text-center">

                <Sparkles
                  size={70}
                  className="text-indigo-400 mb-6"
                />

                <h2 className="text-3xl font-bold mb-4">
                  AI Generated Result
                </h2>

                <p className="text-slate-400 max-w-md">
                  Your product details will appear
                  here after AI analysis.
                </p>

              </div>

            ) : (

              <div>

                <img
                  src={listing.imageUrl}
                  alt=""
                  className="w-full h-62.5 object-cover rounded-3xl mb-8"
                />

                <h2 className="text-4xl font-black mb-8">
                  {listing.title}
                </h2>

                <div className="space-y-5">

                  <div className="flex items-center gap-4 bg-slate-900/70 p-5 rounded-2xl">

                    <Tag className="text-indigo-400" />

                    <div>

                      <p className="text-slate-400 text-sm">
                        Category
                      </p>

                      <p className="font-semibold">
                        {listing.category}
                      </p>

                    </div>

                  </div>

                  <div className="flex items-center gap-4 bg-slate-900/70 p-5 rounded-2xl">

                    <IndianRupee className="text-green-400" />

                    <div>

                      <p className="text-slate-400 text-sm">
                        Estimated Price
                      </p>

                      <p className="font-semibold">
                        {listing.estimatedPrice}
                      </p>

                    </div>

                  </div>

                  <div className="flex items-center gap-4 bg-slate-900/70 p-5 rounded-2xl">

                    <PackageCheck className="text-yellow-400" />

                    <div>

                      <p className="text-slate-400 text-sm">
                        Condition
                      </p>

                      <p className="font-semibold">
                        {listing.condition}
                      </p>

                    </div>

                  </div>

                </div>

                {/* Description */}
                <div className="mt-8 bg-slate-900/70 p-6 rounded-2xl">

                  <h3 className="text-xl font-bold mb-4">
                    Description
                  </h3>

                  <p className="text-slate-300 leading-relaxed">
                    {listing.description}
                  </p>

                </div>

                {/* Tags */}
                <div className="mt-8">

                  <h3 className="text-xl font-bold mb-4">
                    Tags
                  </h3>

                  <div className="flex flex-wrap gap-3">

                    {listing.tags?.map(
                      (tag, index) => (

                        <span
                          key={index}
                          className="bg-indigo-500/20 text-indigo-300 px-4 py-2 rounded-full text-sm border border-indigo-500/30"
                        >
                          #{tag}
                        </span>
                      )
                    )}

                  </div>

                </div>

               <input
  type="number"
  placeholder="Semester"

  value={listing.semester || ""}

  onChange={(e) =>

    setListing({

      ...listing,

      semester:
        Number(e.target.value),
    })
  }

  className="w-full mt-6 bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
/> 

                {/* Save Button */}
                <button
                  onClick={handleSaveProduct}

                  className="w-full mt-10 bg-green-600 hover:bg-green-700 transition-all duration-300 py-4 rounded-2xl text-lg font-bold flex items-center justify-center gap-3"
                >

                  <Save size={22} />

                  {saving
                    ? "Saving Product..."
                    : "Save Product"}

                </button>

              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default AiListing;