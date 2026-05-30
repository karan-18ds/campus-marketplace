import { useEffect, useState } from "react";

import axios from "axios";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

const EditProduct = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({

      title: "",

      description: "",

      estimatedPrice: "",

      condition: "",

      category: "",
    });

  // Fetch Product
  useEffect(() => {

    const fetchProduct =
      async () => {

        try {

          const { data } =
            await axios.get(
              `https://campus-marketplace-ri6f.onrender.com/api/products/${id}`
            );

          setFormData({

            title:
              data.title || "",

            description:
              data.description || "",

            estimatedPrice:
              data.estimatedPrice || "",

            condition:
              data.condition || "",

            category:
              data.category || "",
          });

        } catch (error) {

          console.log(error);
        }
      };

    fetchProduct();

  }, [id]);

  // Handle Change
  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  // Update Product
  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        await axios.put(
          `https://campus-marketplace-ri6f.onrender.com/api/products/${id}`,

          formData,

          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        alert(
          "Product Updated Successfully"
        );

        navigate(
          `/product/${id}`
        );

      } catch (error) {

        console.log(error);

        alert(
          "Update Failed"
        );
      }
    };

  return (

    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-black text-white flex items-center justify-center px-6 py-12">

      <div className="w-full max-w-3xl bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl">

        <h1 className="text-4xl font-black mb-10">
          Edit Product
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <input
            type="text"
            name="title"
            placeholder="Product Title"

            value={formData.title}

            onChange={handleChange}

            className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
          />

          <textarea
            name="description"
            placeholder="Description"

            rows="5"

            value={formData.description}

            onChange={handleChange}

            className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
          />

          <input
            type="text"
            name="estimatedPrice"
            placeholder="Price"

            value={formData.estimatedPrice}

            onChange={handleChange}

            className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
          />

          <input
            type="text"
            name="condition"
            placeholder="Condition"

            value={formData.condition}

            onChange={handleChange}

            className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
          />

          <input
            type="text"
            name="category"
            placeholder="Category"

            value={formData.category}

            onChange={handleChange}

            className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
          />

          <button
            type="submit"

            className="w-full bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 py-4 rounded-2xl text-lg font-bold"
          >

            Save Changes

          </button>

        </form>

      </div>

    </div>
  );
};

export default EditProduct;