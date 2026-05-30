import { useState } from "react";
import { loginUser } from "../services/authService";
import useAuthStore from "../store/authStore";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const { setUser } =
  useAuthStore();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const login = useAuthStore(
    (state) => state.login
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const data =
      await loginUser(formData);

    // Save token
    localStorage.setItem(
      "token",
      data.token
    );

    // Save user
    localStorage.setItem(
      "user",
      JSON.stringify(data.user)
    );

    // Zustand update
    setUser(data.user);

    alert("Login Successful");

    navigate("/dashboard");

  } catch (error) {

    console.log(error);

    alert("Login Failed");
  }
};

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-black flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-white/10 border border-white/10 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-2xl grid lg:grid-cols-2">

        {/* LEFT */}
        <div className="hidden lg:flex flex-col justify-center bg-linear-to-br from-purple-700 to-indigo-700 p-12 text-white">

          <div className="flex items-center gap-3 mb-8">
            <div className="bg-white/20 p-3 rounded-2xl">
              <GraduationCap size={34} />
            </div>

            <h1 className="text-3xl font-bold">
              Campus Marketplace
            </h1>
          </div>

          <h2 className="text-5xl font-black leading-tight mb-6">
            Welcome
            <br />
            Back Student
          </h2>

          <p className="text-indigo-100 text-lg leading-relaxed">
            Continue buying, selling and sharing resources with
            your college community.
          </p>

        </div>

        {/* RIGHT */}
        <div className="bg-slate-950 p-8 lg:p-12 text-white flex items-center">

          <div className="w-full max-w-md mx-auto">

            <div className="mb-8">
              <h2 className="text-4xl font-bold mb-3">
                Login
              </h2>

              <p className="text-slate-400">
                Access your student marketplace dashboard.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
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

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 py-3 rounded-xl font-semibold text-lg"
              >
                Login
              </button>
            </form>

            <p className="text-center text-slate-400 mt-6">
              Don’t have an account?{" "}

              <Link
                to="/register"
                className="text-indigo-400 hover:text-indigo-300"
              >
                Register
              </Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;