import { useState } from "react";
import { registerUser } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone:"",
    college: "",
    department: "",
    course: "",
    semester: "",
    year: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      console.log(formData);
      await registerUser(formData);

      alert("Registration Successful");

      navigate("/login");
    } catch (error) {
     console.log(error.response?.data);
     console.log(error.message);

      alert("Registration Failed");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-black flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl bg-white/10 border border-white/10 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-2xl grid lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="hidden lg:flex flex-col justify-between bg-linear-to-br from-indigo-600 to-purple-700 p-12 text-white">
          
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-white/20 p-3 rounded-2xl">
                <GraduationCap size={34} />
              </div>

              <h1 className="text-3xl font-bold">
                Campus Marketplace
              </h1>
            </div>

            <h2 className="text-5xl font-black leading-tight mb-6">
              Join Your
              <br />
              Student Community
            </h2>

            <p className="text-indigo-100 text-lg leading-relaxed">
              Buy, sell and share academic resources with students
              inside your college ecosystem powered by AI.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-white/10 rounded-2xl p-5">
              ✓ AI Product Listing
            </div>

            <div className="bg-white/10 rounded-2xl p-5">
              ✓ Semester Based Marketplace
            </div>

            <div className="bg-white/10 rounded-2xl p-5">
              ✓ Verified Student Access
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-slate-950 p-8 lg:p-12 text-white">
          
          <div className="max-w-md mx-auto">

            <div className="mb-8">
              <h2 className="text-4xl font-bold mb-3">
                Create Account
              </h2>

              <p className="text-slate-400">
                Start your AI-powered campus journey.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                onChange={handleChange}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
              />

              <input
                type="email"
                name="email"
                placeholder="College Email"
                onChange={handleChange}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
              />

              <input
  type="text"
  name="phone"
  placeholder="Phone Number"

  value={formData.phone}

  onChange={handleChange}

  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
/>

              <input
                type="text"
                name="college"
                placeholder="College Name"
                onChange={handleChange}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="department"
                  placeholder="Department"
                  onChange={handleChange}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                />

                <input
                  type="text"
                  name="course"
                  placeholder="Course"
                  onChange={handleChange}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="number"
                  name="semester"
                  placeholder="Semester"
                  onChange={handleChange}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                />

                <input
                  type="number"
                  name="year"
                  placeholder="Year"
                  onChange={handleChange}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 py-3 rounded-xl font-semibold text-lg"
              >
                Create Account
              </button>
            </form>

            <p className="text-center text-slate-400 mt-6">
              Already have an account?{" "}

              <Link
                to="/login"
                className="text-indigo-400 hover:text-indigo-300"
              >
                Login
              </Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Register;