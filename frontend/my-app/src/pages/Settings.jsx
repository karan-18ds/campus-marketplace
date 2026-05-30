import { useEffect, useState } from "react";
import axios from "axios";
import useAuthStore from "../store/authStore";

const Settings = () => {
  const { user, setUser } = useAuthStore();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    college: "",
    department: "",
    course: "",
    semester: "",
    year: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        phone: user.phone || "",
        college: user.college || "",
        department: user.department || "",
        course: user.course || "",
        semester: user.semester || "",
        year: user.year || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token =
        localStorage.getItem("token");

      const { data } =
        await axios.put(
          "https://campus-marketplace-ri6f.onrender.com/api/users/profile",
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

      setUser(data);

      localStorage.setItem(
        "user",
        JSON.stringify(data)
      );

      alert("Profile Updated Successfully");
    } catch (error) {
      console.log(error);

      alert("Failed to Update Profile");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-black text-white">

      <div className="max-w-3xl mx-auto px-6 py-12">

        <h1 className="text-5xl font-black mb-10">
          Settings
        </h1>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
            />

            <input
              type="text"
              name="college"
              placeholder="College"
              value={formData.college}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              value={formData.department}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
            />

            <input
              type="text"
              name="course"
              placeholder="Course"
              value={formData.course}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
            />

            <div className="grid grid-cols-2 gap-5">

              <input
                type="number"
                name="semester"
                placeholder="Semester"
                value={formData.semester}
                onChange={handleChange}
                className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="number"
                name="year"
                placeholder="Year"
                value={formData.year}
                onChange={handleChange}
                className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 py-4 rounded-2xl font-bold text-lg"
            >
              Update Profile
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Settings;