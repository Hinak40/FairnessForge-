import React, { useState } from "react";
import { ArrowLeft, GraduationCap } from "lucide-react";
import { apiFetch } from "../../utils/api";

export default function FYPRequestForm({ setView }) {

  const [formData, setFormData] = useState({
    studentName: "",
    regNo: "",
    email: "",
    department: "",
    semester: "",
    projectTitle: "",
    supervisor: "",
    coSupervisor: "",
    description: "",
    declaration: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");
    setErrorMsg("");

    try {
      await apiFetch("/groups/request", {
        method: "POST",
        body: JSON.stringify({
          name: formData.projectTitle,
          department: formData.department,
          section: "",
          projectTitle: formData.projectTitle,
          supervisorName: formData.supervisor,
          coSupervisor: formData.coSupervisor,
          projectDescription: formData.description,
          studentName: formData.studentName,
          registrationNumber: formData.regNo,
          email: formData.email,
          semester: formData.semester,
        }),
      });

      setMessage("FYP request submitted. Your supervisor has been notified for approval.");

      setFormData({
        studentName: "",
        regNo: "",
        email: "",
        department: "",
        semester: "",
        projectTitle: "",
        supervisor: "",
        coSupervisor: "",
        description: "",
        declaration: false,
      });

      setTimeout(() => setView("home"), 1800);
    } catch (err) {
      setErrorMsg(err.message || "Request submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafd] p-6">

      {/* Back Button */}
      <button
        onClick={() => setView("home")}
        className="flex items-center gap-2 text-cyan-600 font-bold mb-6"
      >
        <ArrowLeft size={18} />
        Back
      </button>

<div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-[#132631] p-8 text-center">
          <GraduationCap className="mx-auto text-white h-10 w-10 mb-3" />
          <h1 className="text-white text-2xl font-bold">
            FYP Project Request Form
          </h1>
          <p className="text-slate-300 text-sm mt-2">
            Submit your project for teacher approval
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {message && <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 text-sm font-semibold">{message}</div>}
          {errorMsg && <div className="p-3 rounded-xl bg-rose-50 text-rose-700 border border-rose-100 text-sm font-semibold">{errorMsg}</div>}

          <input
            name="studentName"
            placeholder="Student Name"
            value={formData.studentName}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />

          <input
            name="regNo"
            placeholder="Registration Number"
            value={formData.regNo}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />

          <input
            name="email"
            placeholder="Email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />

          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          >
            <option value="">Select Department</option>
            <option>Software Engineering</option>
            <option>Computer Science</option>
            <option>AI</option>
            <option>Cyber Security</option>
          </select>

          <select
            name="semester"
            value={formData.semester}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          >
            <option value="">Select Semester</option>
            <option>6th</option>
            <option>7th</option>
            <option>8th</option>
          </select>

          <input
            name="projectTitle"
            placeholder="FYP Project Title"
            value={formData.projectTitle}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />

          <input
            name="supervisor"
            placeholder="Supervisor Name"
            value={formData.supervisor}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />

          <input
            name="coSupervisor"
            placeholder="Co Supervisor (optional)"
            value={formData.coSupervisor}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
          />

          <textarea
            name="description"
            placeholder="Project Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl h-28"
            required
          />

          {/* Declaration */}
          <label className="flex gap-3 text-sm">
            <input
              type="checkbox"
              name="declaration"
              checked={formData.declaration}
              onChange={handleChange}
              required
            />
            I confirm that all information is correct.
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-cyan-500 disabled:bg-slate-300 text-white py-3 rounded-xl font-bold"
          >
            {submitting ? "Submitting..." : "Submit Request"}
          </button>

        </form>
      </div>
    </div>
  );
}
