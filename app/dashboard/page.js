
"use client";

import { useSession, signOut } from "next-auth/react";
import { useState, useEffect } from "react";
import { Briefcase, Users, PlusCircle, LogOut } from "lucide-react";

export default function Dashboard() {
  const { data: session } = useSession();
  const [jobs, setJobs] = useState([]);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [description, setDescription] = useState("");

  // Fetch jobs from API
  const fetchJobs = async () => {
    const res = await fetch("/api/jobs");
    const data = await res.json();
    setJobs(data);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Add new job
  const handleAddJob = async () => {
    if (!title || !company || !location) return alert("Fill all fields");

    const res = await fetch("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, company, location, salary, description }),
    });

    if (res.ok) {
      setTitle("");
      setCompany("");
      setLocation("");
      setSalary("");
      setDescription("");
      fetchJobs();
    }
  };

  if (!session) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>

      {/* Welcome */}
      <div className="bg-white p-4 rounded mb-6 shadow">
        <h2 className="text-lg font-semibold">Welcome, {session.user.name}</h2>
        <p className="text-gray-500">Manage jobs and applicants from here.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <StatCard title="Total Jobs" value={jobs.length} icon={<Briefcase />} />
        <StatCard title="Applicants" value="120" icon={<Users />} />
        <StatCard title="Active Jobs" value={jobs.length} icon={<Briefcase />} />
      </div>

      {/* Add Job Form */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h3 className="font-semibold mb-4">Add New Job</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Job Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Salary"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            className="border p-2 rounded"
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-2 rounded md:col-span-2"
          />
        </div>
        <button
          onClick={handleAddJob}
          className="mt-4 flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded"
        >
          <PlusCircle size={18} /> Add Job
        </button>
      </div>

      {/* Jobs Table */}
      <div className="bg-white shadow rounded overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Title</th>
              <th className="p-3">Company</th>
              <th className="p-3">Location</th>
              <th className="p-3">Salary</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job._id} className="border-t">
                <td className="p-3">{job.title}</td>
                <td className="p-3">{job.company}</td>
                <td className="p-3">{job.location}</td>
                <td className="p-3">{job.salary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white p-4 rounded shadow flex justify-between items-center">
      <div>
        <h3 className="text-gray-500">{title}</h3>
        <p className="text-2xl font-bold">{value}</p>
      </div>
      <div className="text-blue-600">{icon}</div>
    </div>
  );
}
