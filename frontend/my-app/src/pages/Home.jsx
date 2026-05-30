import { Link } from "react-router-dom";
import {
  GraduationCap,
  ShoppingBag,
  Brain,
  BookOpen,
  Upload,
  ShieldCheck,
} from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-black text-white">
      
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-6 lg:px-12 py-5 border-b border-white/10 backdrop-blur-lg sticky top-0 z-50 bg-black/30">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-2xl">
            <GraduationCap size={28} />
          </div>

          <h1 className="text-2xl font-bold">
            Campus Marketplace
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="text-slate-300 hover:text-white transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-indigo-600 hover:bg-indigo-700 transition px-5 py-2 rounded-xl font-medium"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
<section className="max-w-7xl mx-auto px-6 lg:px-12 py-24 min-h-[85vh] flex items-center justify-center">

  {/* CENTER CONTENT */}
  <div className="max-w-4xl mx-auto flex flex-col items-center text-center">

    <div className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 px-4 py-2 rounded-full mb-6">
      <Brain size={18} />
      AI Powered Student Marketplace
    </div>

    <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
      Buy, Sell &
      <span className="text-indigo-500">
        {" "}Learn
      </span>
      <br />
      Inside Your Campus
    </h1>

    <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-2xl">
      A smart AI-powered college marketplace where students can
      buy and sell gadgets, books, notes, PYQs and
      academic resources with instant AI listing generation.
    </p>

    <div className="flex flex-wrap justify-center gap-4">
      
      <Link
        to="/register"
        className="bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 px-7 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:scale-105"
      >
        Get Started
      </Link>

      <Link
        to="/marketplace"
        className="border border-slate-700 hover:border-slate-500 hover:bg-white/5 transition-all duration-300 px-7 py-4 rounded-2xl font-semibold text-lg"
      >
        Explore Marketplace
      </Link>

    </div>

  </div>

</section>


        {/* RIGHT */}
        {/* <div className="relative">
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
            
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">
                AI Features
              </h2>

              
            </div> */}

            {/* <div className="space-y-6"> */}
              
              {/* FEATURE CARD */}
              {/* <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-indigo-600 p-3 rounded-xl">
                    <Upload size={24} />
                  </div> */}

                  {/* <div>
                    <h3 className="text-xl font-semibold">
                      AI Instant Listing
                    </h3> */}

                    {/* <p className="text-slate-400 text-sm">
                      Upload product image & AI generates details.
                    </p>
                  </div>
                </div> */}

                {/* <div className="bg-slate-800 rounded-xl p-4 text-sm text-slate-300">
                  ✔ Auto product title
                  <br />
                  ✔ Smart pricing
                  <br />
                  ✔ AI category detection
                </div>
              </div> */}

              {/* FEATURE CARD */}
              {/* <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-purple-600 p-3 rounded-xl">
                    <BookOpen size={24} />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">
                      Academic Extraction
                    </h3>

                    <p className="text-slate-400 text-sm">
                      Extract syllabus & course info from images.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-800 rounded-xl p-4 text-sm text-slate-300">
                  ✔ PYQ detection
                  <br />
                  ✔ Subject mapping
                  <br />
                  ✔ Semester recommendations
                </div>
              </div> */}

              {/* FEATURE CARD */}
              {/* <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-green-600 p-3 rounded-xl">
                    <ShieldCheck size={24} />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">
                      Verified Students
                    </h3>

                    <p className="text-slate-400 text-sm">
                      Safe marketplace for college students.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-800 rounded-xl p-4 text-sm text-slate-300">
                  ✔ College authentication
                  <br />
                  ✔ Trusted buyers & sellers
                  <br />
                  ✔ Secure transactions
                </div>
              </div> */}

            
          
        
     

      {/* FEATURE SECTION */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            Everything Students Need
          </h2>

          <p className="text-slate-400 text-lg">
            Smart marketplace ecosystem for modern campuses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition">
            <ShoppingBag
              size={40}
              className="text-indigo-400 mb-5"
            />

            <h3 className="text-2xl font-bold mb-3">
              Marketplace
            </h3>

            <p className="text-slate-400">
              Buy & sell gadgets, books, furniture and accessories.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition">
            <Brain
              size={40}
              className="text-purple-400 mb-5"
            />

            <h3 className="text-2xl font-bold mb-3">
              AI Powered
            </h3>

            <p className="text-slate-400">
              GPT-4 & LLaMA based intelligent listing system.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition">
            <BookOpen
              size={40}
              className="text-pink-400 mb-5"
            />

            <h3 className="text-2xl font-bold mb-3">
              Academic Hub
            </h3>

            <p className="text-slate-400">
              Share notes, PYQs and semester resources.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition">
            <ShieldCheck
              size={40}
              className="text-green-400 mb-5"
            />

            <h3 className="text-2xl font-bold mb-3">
              Trusted Campus
            </h3>

            <p className="text-slate-400">
              Verified student marketplace for secure trading.
            </p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center text-slate-500">
        © 2026 Campus Marketplace • AI Powered Student Ecosystem
      </footer>
    </div>
  );
};

export default Home;