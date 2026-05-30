import { useEffect, useState } from "react";

import axios from "axios";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import {
  ArrowLeft,
  IndianRupee,
  PackageCheck,
  Tag,
  MessageCircle,
  GraduationCap,
  School,
} from "lucide-react";

const ProductDetails = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] =
    useState(null);

  // Fetch Product
  useEffect(() => {

    const fetchProduct =
      async () => {

        try {

          const { data } =
            await axios.get(
              `https://campus-marketplace-ri6f.onrender.com/api/products/${id}`
            );

          setProduct(data);

        } catch (error) {

          console.log(error);
        }
      };

    fetchProduct();

  }, [id]);

  if (!product) {

    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center text-2xl">
        Loading...
      </div>
    );
  }

  const currentUser =
  JSON.parse(localStorage.getItem("user"));

  const isOwner =
  currentUser?._id === product?.seller?._id;

  const handleDelete = async () => {

  try {

    const token =
      localStorage.getItem("token");

    await axios.delete(
      `https://campus-marketplace-ri6f.onrender.com/api/products/${id}`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );

    alert("Product Deleted");

    navigate("/marketplace");

  } catch (error) {

    console.log(error);

    alert("Delete Failed");
  }
};

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Back Button */}
        <button
          onClick={() => navigate("/dashboard")}

          className="flex items-center gap-3 mb-10 bg-white/10 hover:bg-white/20 transition-all duration-300 px-6 py-3 rounded-2xl border border-white/10"
        >

          <ArrowLeft size={20} />

          Back

        </button>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-12">

          {/* LEFT SIDE IMAGE */}
          <div>

            <img
              src={product.imageUrl}
              alt={product.title}

              className="w-full h-150 object-cover rounded-3xl border border-white/10 shadow-2xl"
            />

          </div>

          {/* RIGHT SIDE */}
          <div>

            {/* Category */}
            <span className="bg-indigo-500/20 text-indigo-300 px-4 py-2 rounded-full text-sm">
              {product.category}
            </span>

            {/* Title */}
            <h1 className="text-5xl font-black mt-6 mb-6 leading-tight">
              {product.title}
            </h1>

            {/* Price */}
            <div className="flex items-center gap-3 mb-8">

              <IndianRupee
                size={30}
                className="text-green-400"
              />

              <span className="text-4xl font-bold text-green-400">
                {product.estimatedPrice}
              </span>

            </div>

            {/* Condition */}
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">

              <PackageCheck className="text-yellow-400" />

              <div>

                <p className="text-slate-400 text-sm">
                  Condition
                </p>

                <p className="font-semibold text-lg">
                  {product.condition}
                </p>

              </div>

            </div>

            {/* Semester */}
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">

              <GraduationCap className="text-indigo-400" />

              <div>

                <p className="text-slate-400 text-sm">
                  Semester
                </p>

                <p className="font-semibold text-lg">
                  {product.semester || "Not Mentioned"}
                </p>

              </div>

            </div>

            {/* College */}
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-5 mb-8">

              <School className="text-pink-400" />

              <div>

                <p className="text-slate-400 text-sm">
                  College
                </p>

                <p className="font-semibold text-lg">
                  {product.college || "Not Mentioned"}
                </p>

              </div>

            </div>

            {/* Description */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mb-8">

              <h2 className="text-2xl font-bold mb-5">
                Description
              </h2>

              <p className="text-slate-300 leading-relaxed">
                {product.description}
              </p>

            </div>

            {/* Tags */}
            <div className="mb-10">

              <h2 className="text-2xl font-bold mb-5">
                Tags
              </h2>

              <div className="flex flex-wrap gap-3">

                {product.tags?.map(
                  (tag, index) => (

                    <div
                      key={index}
                      className="flex items-center gap-2 bg-indigo-500/20 border border-indigo-500/30 px-4 py-2 rounded-full"
                    >

                      <Tag size={16} />

                      {tag}

                    </div>
                  )
                )}

              </div>

            </div>

           <a
  href={`https://wa.me/91${product?.seller?.phone}?text=Hi, I am interested in your product: ${product.title}`}

  target="_blank"

  rel="noreferrer"

  className="w-full bg-green-600 hover:bg-green-700 transition-all duration-300 py-5 rounded-2xl text-lg font-bold flex items-center justify-center gap-3 shadow-lg"
>

  <MessageCircle size={24} />

  Chat on WhatsApp

</a>

{/* OWNER ACTIONS */}
{isOwner && (

  <div className="flex gap-4 mt-6">

    <button
  onClick={() =>
    navigate(`/edit-product/${id}`)
  }

  className="flex-1 bg-yellow-500 hover:bg-yellow-600 transition-all duration-300 py-4 rounded-2xl text-lg font-bold"
>
  Edit Product
</button>

    <button
      onClick={handleDelete}

      className="flex-1 bg-red-600 hover:bg-red-700 transition-all duration-300 py-4 rounded-2xl text-lg font-bold"
    >
      Delete Product
    </button>

  </div>
)}

          </div>

        </div>

      </div>

    </div>
  );
};

export default ProductDetails;