"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);

  // Fetch jobs from API
  const fetchJobs = async () => {
    const res = await fetch("/api/jobs");
    const data = await res.json();
    setJobs(data);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Available Jobs</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>
    </div>
  );
}

// Job Card Component
function JobCard({ job }) {
  return (
    <div className="bg-white shadow rounded p-4 flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-bold mb-2">{job.title}</h3>
        <p className="text-gray-500">{job.company}</p>
        <p className="text-gray-500">{job.location}</p>
        {job.salary && <p className="text-gray-500">Salary: {job.salary}</p>}
        {job.description && (
          <p className="mt-2 text-gray-700">{job.description}</p>
        )}
      </div>
      <div className="mt-4">
        <Link
          href={`/jobs/${job._id}`} // Optional: detailed job page
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
