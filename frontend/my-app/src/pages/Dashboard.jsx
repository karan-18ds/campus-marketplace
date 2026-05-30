import {
  User,
  ShoppingBag,
  BookOpen,
  Upload,
  Brain,
  TrendingUp,
} from "lucide-react";

import useAuthStore from "../store/authStore";
import { useNavigate } from "react-router-dom";
import { useEffect, useState }
from "react";
import { Settings } from "lucide-react";

import axios from "axios";

const Dashboard = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [stats, setStats] =
  useState({});

  useEffect(() => {

  const fetchStats =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await axios.get(
            "https://campus-marketplace-ri6f.onrender.com/api/dashboard/stats",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setStats(data);

      } catch (error) {

        console.log(error);
      }
    };

  fetchStats();

}, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-black text-white">
      
      {/* TOPBAR */}
      <div className="border-b border-white/10 backdrop-blur-lg bg-black/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          
          <div>
            <h1 className="text-3xl font-bold">
              Student Dashboard
            </h1>

            <p className="text-slate-400 mt-1">
              Welcome back, {user?.name || "Student"}
            </p>
          </div>
           
          {/* <div className="bg-indigo-600 px-5 py-2 rounded-xl">
            Semester {user?.semester || 5}
          </div> */}

          
          
           <button
  onClick={() => navigate("/settings")}
  className="bg-indigo-600  hover:bg-white/20 px-5 py-3 rounded-2xl flex items-center gap-2"
>
  <Settings size={18} />
  Settings
</button>

        </div>
      </div>

      {/* MAIN */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* PROFILE CARD */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mb-10">
          
          <div className="flex items-center gap-6">
            
            <div className="bg-indigo-600 w-24 h-24 rounded-3xl flex items-center justify-center">
              <User size={42} />
            </div>

            <div>
              <h2 className="text-3xl font-bold">
                {user?.name}
              </h2>

              <p className="text-slate-400 mt-2">
                {user?.college}
              </p>

              <div className="flex gap-3 mt-4 flex-wrap">
                <span className="bg-indigo-600/20 text-indigo-300 px-4 py-2 rounded-xl">
                  {user?.department}
                </span>

                <span className="bg-purple-600/20 text-purple-300 px-4 py-2 rounded-xl">
                  {user?.course}
                </span>
                 
                 <span className="bg-purple-600/20 text-purple-300 px-4 py-2 rounded-xl">
                  Sem : {user?.semester}
                </span>


                <span className="bg-pink-600/20 text-pink-300 px-4 py-2 rounded-xl">
                  Year {user?.year}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <ShoppingBag
              className="text-indigo-400 mb-4"
              size={40}
            />

            <h2 className="text-4xl font-bold mb-2">
              {stats.productsCount || 0}
            </h2>

            <p className="text-slate-400">
              Products Listed
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <BookOpen
              className="text-pink-400 mb-4"
              size={40}
            />

            <h2 className="text-4xl font-bold mb-2">
              {stats.productsCount || 0}
            </h2>

            <p className="text-slate-400">
              Academic Resources
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <TrendingUp
              className="text-green-400 mb-4"
              size={40}
            />

            <h2 className="text-4xl font-bold mb-2">
              {stats.marketplaceProducts || 0}
            </h2>

            <p className="text-slate-400">
              Marketplace Prodducts
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <Brain
              className="text-purple-400 mb-4"
              size={40}
            />

            <h2 className="text-4xl font-bold mb-2">
              AI
            </h2>

            <p className="text-slate-400">
              Smart Recommendations
            </p>
          </div>

        </div>

        {/* QUICK ACTIONS */}
        <div className="grid lg:grid-cols-3 gap-6">
          
          <div className="bg-linear-to-br from-indigo-600 to-indigo-700 rounded-3xl p-8">
            <Upload size={48} className="mb-6" />

            <h2 className="text-3xl font-bold mb-4">
              AI Instant Listing
            </h2>

            <p className="text-indigo-100 mb-6">
              Upload product image and AI will generate
              title, category and pricing automatically.
            </p>

            <button 
              onClick={() => navigate("/ai-listing")}
            className="bg-white text-black px-6 py-3 rounded-2xl font-semibold">
              Upload Product
            </button>
          </div>

          <div className="bg-linear-to-br from-purple-600 to-pink-600 rounded-3xl p-8">
            <BookOpen size={48} className="mb-6" />

            <h2 className="text-3xl font-bold mb-4">
              Academic Hub
            </h2>

            <p className="text-purple-100 mb-6">
              Upload PYQs, syllabus notes and academic
              materials for your semester.
            </p>

            <button 
            onClick={() => navigate("/academicHub")}
            className="bg-white text-black px-6 py-3 rounded-2xl font-semibold">
              Upload Resources
            </button>
          </div>

          <div className="bg-linear-to-br from-emerald-600 to-green-600 rounded-3xl p-8">
            <ShoppingBag size={48} className="mb-6" />

            <h2 className="text-3xl font-bold mb-4">
              Marketplace
            </h2>

            <p className="text-green-100 mb-6">
              Explore products and deals available
              inside your college ecosystem.
            </p>

            <button
            onClick={() => navigate("/marketplace")}
            className="bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:bg-slate-200 transition"
            >
            Browse Marketplace
            </button>    
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;