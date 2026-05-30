import { useEffect, useState } from "react";
import axios from "axios";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";

const Marketplace = () => {

  const [products, setProducts] =
    useState([]);

  const [filteredProducts,
    setFilteredProducts] =
    useState([]);

  const [search,
    setSearch] =
    useState("");

  const [category,
    setCategory] =
    useState("All");

  // Fetch Products
  useEffect(() => {

    const fetchProducts =
      async () => {

        try {

         const token =
  localStorage.getItem("token");

const { data } =
  await axios.get(
    "https://campus-marketplace-ri6f.onrender.com/api/products",
    {
      headers: {
        Authorization:
          `Bearer ${token}`,
      },
    }
  );

          setProducts(data);

          setFilteredProducts(data);

        } catch (error) {

          console.log(error);
        }
      };

    fetchProducts();

  }, []);

  // Search + Filter
  useEffect(() => {

    let updatedProducts =
      [...products];

    // Search
    if (search) {

      updatedProducts =
        updatedProducts.filter(
          (product) =>
            product.title
              .toLowerCase()
              .includes(
                search.toLowerCase()
              )
        );
    }

    // Category
    if (category !== "All") {

      updatedProducts =
        updatedProducts.filter(
          (product) =>
            product.category ===
            category
        );
    }

    setFilteredProducts(
      updatedProducts
    );

  }, [search, category, products]);

  const categories = [
    "All",
    "Electronics",
    "Books",
    "PYQ Paper",
    "Accessories",
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* HEADER */}
        <div className="mb-12">

          <h1 className="text-5xl font-black mb-4">
            Marketplace
          </h1>

          <p className="text-slate-400 text-lg">
            Buy & Sell products within your college community.
          </p>

        </div>

        {/* SEARCH */}
        <div className="flex flex-col lg:flex-row gap-5 mb-10">

          <div className="flex items-center bg-white/10 border border-white/10 rounded-2xl px-5 py-4 flex-1">

            <Search className="text-slate-400 mr-3" />

            <input
              type="text"
              placeholder="Search products..."

              value={search}

              onChange={(e) =>
                setSearch(e.target.value)
              }

              className="bg-transparent outline-none w-full"
            />

          </div>

          {/* Categories */}
          <select
            value={category}

            onChange={(e) =>
              setCategory(e.target.value)
            }

            className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4 outline-none"
          >

            {categories.map((cat) => (

              <option
                key={cat}
                value={cat}
                className="text-black"
              >
                {cat}
              </option>

            ))}

          </select>

        </div>

        {/* PRODUCTS GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredProducts.map(
            (product) => (

              <Link
                key={product._id}

                to={`/product/${product._id}`}
              >

                <div className="bg-white/5 border border-white/10 hover:border-indigo-500/40 transition-all duration-300 rounded-3xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl">

                  {/* Image */}
                  <img
                    src={product.imageUrl}
                    alt={product.title}

                    className="w-full h-64 object-cover"
                  />

                  {/* Content */}
                  <div className="p-6">

                    <div className="flex items-center justify-between mb-4">

                      <span className="bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-sm">
                        {product.category}
                      </span>

                      <span className="text-green-400 font-bold">
                        {product.estimatedPrice}
                      </span>

                    </div>

                    <h2 className="text-2xl font-bold mb-3">
                      {product.title}
                    </h2>

                    <p className="text-slate-400 text-sm mb-5 line-clamp-2">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between">

                      <span className="text-yellow-400 text-sm">
                        {product.condition}
                      </span>

                      <button className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-xl text-sm font-semibold">
                        View Details
                      </button>

                    </div>

                  </div>

                </div>

              </Link>
            )
          )}

        </div>

      </div>

    </div>
  );
};

export default Marketplace;