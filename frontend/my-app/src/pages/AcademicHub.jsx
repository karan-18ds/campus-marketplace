import { useEffect, useState } from "react";

import axios from "axios";

import {
  Upload,
  BookOpen,
  Download,
  Search,
  GraduationCap,
} from "lucide-react";

const API_URL = "https://campus-marketplace-ri6f.onrender.com/api";


const auth = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

const loadRazorpay = () =>
  new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = resolve;
    script.onerror = reject;
    document.body.appendChild(script);
  });

const AcademicHub = () => {

  const [resources, setResources] =
    useState([]);

  const [search, setSearch] =
    useState("");

    const [semesterFilter, setSemesterFilter] =
  useState("");

const [subjectFilter, setSubjectFilter] =
  useState("");

  const [formData, setFormData] =
    useState({

      title: "",

      description: "",

      semester: "",

      subject: "",

      department: "",

      price: "",

      pdf: null,
    });

  // Fetch Resources
  useEffect(() => {

    fetchResources();

  }, []);

  const fetchResources = async () => {
  try {
    const token = localStorage.getItem("token");

    const { data } = await axios.get(API_URL, {
  headers: { Authorization: `Bearer ${token}` },
});

    setResources(data);
  } catch (error) {
    console.log(error);
  }
};
  const download = async (id) => {
    const { data } = await axios.get(`${API_URL}/${id}/download`, auth());
    window.location.assign(data.url);
  };

  const handleGet = async (resource) => {
    try {
      if (!resource.price || resource.owned) return await download(resource._id);

      await loadRazorpay();
      const { data } = await axios.post(`${API_URL}/${resource._id}/order`, {}, auth());

      new window.Razorpay({
        key: data.key,
        order_id: data.orderId,
        amount: data.amount,
        currency: "INR",
        name: "CampusMarket",
        description: resource.title,
        handler: async (payment) => {
          try {
            await axios.post(`${API_URL}/verify-payment`, payment, auth());
            await fetchResources();
            await download(resource._id);
          } catch {
            alert("Payment received but not confirmed. Do not pay again; contact support.");
          }
        },
      }).open();
    } catch (error) {
      alert(error.response?.data?.message || "Could not start the download");
    }
  };

  // Handle Change
  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  // Upload Resource
  const handleSubmit =
  async (e) => {

    e.preventDefault();

    try {

      const token =
        localStorage.getItem(
          "token"
        );

      // Create FormData
      const data =
        new FormData();

      data.append(
        "title",
        formData.title
      );

      data.append(
        "description",
        formData.description
      );

      data.append(
        "semester",
        formData.semester
      );

      data.append(
        "subject",
        formData.subject
      );

      data.append(
        "department",
        formData.department
      );

      data.append("price", formData.price || 0);

      data.append(
        "pdf",
        formData.pdf
      );

      await axios.post(

        API_URL,
        data,

        {
          headers: {

            Authorization:
              `Bearer ${token}`,

            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      alert(
        "Resource Uploaded Successfully"
      );

      setFormData({

        title: "",

        description: "",

        semester: "",

        subject: "",

        department: "",

        price: "",

        pdf: null,
      });

      fetchResources();

    } catch (error) {

      console.log(error);

      alert(
        "Upload Failed"
      );
    }
  };

  const filteredResources =
  resources.filter((item) => {

    const matchesSearch =
      item.title
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        );

    const matchesSemester =
      semesterFilter === ""
        ? true
        : item.semester ===
          Number(semesterFilter);

    const matchesSubject =
      subjectFilter === ""
        ? true
        : item.subject
            ?.toLowerCase()
            .includes(
              subjectFilter.toLowerCase()
            );

    return (
      matchesSearch &&
      matchesSemester &&
      matchesSubject
    );
  });

  return (

    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-black text-white">

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* HEADER */}
        <div className="text-center mb-16">

          <div className="inline-flex items-center gap-3 bg-indigo-500/20 border border-indigo-500/30 px-5 py-2 rounded-full mb-6">

            <GraduationCap size={18} />

            <span className="text-sm font-medium">
              Student Academic Ecosystem
            </span>

          </div>

          <h1 className="text-6xl font-black mb-6">

            Academic
            <span className="text-indigo-400">
              {" "}Hub
            </span>

          </h1>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto">

            Upload notes, PYQs, study materials
            and semester resources for your
            college community.

          </p>

        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-3 gap-10">

          {/* LEFT SIDE */}
          <div className="lg:col-span-1">

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl sticky top-10">

              <div className="flex items-center gap-3 mb-8">

                <Upload className="text-indigo-400" />

                <h2 className="text-2xl font-bold">
                  Upload Resource
                </h2>

              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                <input
                  type="text"
                  name="title"
                  placeholder="Resource Title"

                  value={formData.title}

                  onChange={handleChange}

                  className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
                />

                <textarea
                  name="description"
                  placeholder="Description"

                  value={formData.description}

                  onChange={handleChange}

                  rows="4"

                  className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
                />

                <input
                  type="number"
                  name="semester"
                  placeholder="Semester"

                  value={formData.semester}

                  onChange={handleChange}

                  className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
                />

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"

                  value={formData.subject}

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
                  type="number"
                  name="price"
                  min="0"
                  max="5000"
                  step="1"
                  placeholder="Price in ₹ (leave empty for free)"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
                />

               <input
                type="file"
                accept=".pdf"

                onChange={(e) =>

                setFormData({
 
                  ...formData,

                      pdf:
                     e.target.files[0],
                  })
             }

  className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none"
/>

                <button
                  type="submit"

                  className="w-full bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 py-4 rounded-2xl font-bold text-lg"
                >

                  Upload Resource

                </button>

              </form>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-2">

            {/* FILTERS */}
<div className="grid md:grid-cols-2 gap-5 mb-8">

  {/* Semester Filter */}
  <select
    value={semesterFilter}

    onChange={(e) =>
      setSemesterFilter(
        e.target.value
      )
    }

    className="bg-black/10 border border-white/10 rounded-2xl px-5 py-4 outline-none"
  >

    <option value="">
      All Semesters
    </option>

    {[1,2,3,4,5,6,7,8].map(
      (sem) => (

        <option
          key={sem}
          value={sem}
        >
          Semester {sem}
        </option>
      )
    )}

  </select>

  {/* Subject Filter */}
  <input
    type="text"

    placeholder="Filter by Subject"

    value={subjectFilter}

    onChange={(e) =>
      setSubjectFilter(
        e.target.value
      )
    }

    className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4 outline-none"
  />

</div>

            {/* SEARCH */}
            <div className="relative mb-10">

              <Search
                className="absolute left-5 top-4 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search resources..."

                value={search}

                onChange={(e) =>
                  setSearch(e.target.value)
                }

                className="w-full bg-white/10 border border-white/10 rounded-2xl pl-14 pr-5 py-4 outline-none"
              />

            </div>

            {/* RESOURCE GRID */}
            <div className="grid md:grid-cols-2 gap-8">

              {filteredResources.map(
                (resource) => (

                  <div
                    key={resource._id}

                    className="bg-white/5 border border-white/10 rounded-3xl p-7 backdrop-blur-xl hover:scale-[1.02] transition-all duration-300"
                  >

                    <div className="flex items-center gap-3 mb-5">

                      <BookOpen className="text-indigo-400" />

                      <span className="text-sm bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full">

                        Semester {resource.semester}

                      </span>

                    </div>

                    <h2 className="text-2xl font-bold mb-4">

                      {resource.title}

                    </h2>

                    <p className="text-slate-400 mb-5 leading-relaxed">

                      {resource.description}

                    </p>

                    <div className="space-y-2 mb-6">

                      <p>
                        <span className="text-slate-500">
                          Subject:
                        </span>{" "}

                        {resource.subject}
                      </p>

                      <p>
                        <span className="text-slate-500">
                          Department:
                        </span>{" "}

                        {resource.department}
                      </p>

                      <p>
                        <span className="text-slate-500">
                          Uploaded By:
                        </span>{" "}

                        {resource.uploadedBy?.name}
                      </p>

                    </div>

                    <button
                      type="button"
                      onClick={() => handleGet(resource)}
                      className="w-full bg-green-600 hover:bg-green-700 transition-all duration-300 py-3 rounded-2xl font-semibold flex items-center justify-center gap-3"
                    >
                      <Download size={20} />
                      {!resource.price
                        ? "Download free"
                        : resource.owned
                        ? "Download PDF"
                        : `Buy for ₹${resource.price}`}
                    </button>

                  </div>
                )
              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default AcademicHub;