// "use client";

// import { useSession, signOut } from "next-auth/react";
// import { useEffect, useState } from "react";

// export default function UserDashboard() {
//     const { data: session, status } = useSession();
//     const [jobs, setJobs] = useState([]);

//     useEffect(() => {
//         const fetchJobs = async () => {
//             const res = await fetch("/api/jobs");
//             const data = await res.json();
//             setJobs(data);
//         };
//         fetchJobs();
//     }, []);

//     if (status === "loading") return <p>Loading...</p>;
//     if (!session) return <p>Please sign in to see jobs.</p>;

//     return (
//         <div className="min-h-screen bg-gray-100 p-6">
//             <div className="flex justify-between items-center mb-6">
//                 <h1 className="text-2xl font-bold">User Dashboard</h1>
//                 <button
//                     onClick={() => signOut({ callbackUrl: "/" })}
//                     className="bg-red-500 text-white px-4 py-2 rounded"
//                 >
//                     Logout
//                 </button>
//             </div>

//             <div className="bg-white p-4 rounded mb-6 shadow">
//                 <h2 className="text-lg font-semibold">
//                     Welcome, {session.user.name}
//                 </h2>
//                 <p className="text-gray-500">
//                     Browse available jobs and apply directly.
//                 </p>
//             </div>

//             {/* Jobs List */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {jobs.map((job) => (
//                     <JobCard key={job._id} job={job} />
//                 ))}
//             </div>
//         </div>
//     );
// }

// // Job Card Component
// function JobCard({ job }) {
//     const handleApply = () => {
//         alert(`Applied for ${job.title} at ${job.company}`);
//         // You can later connect this to MongoDB to save application
//     };

//     return (
//         <div className="bg-white shadow rounded p-4">
//             <h3 className="text-xl font-bold">{job.title}</h3>
//             <p className="text-gray-500">{job.company}</p>
//             <p className="text-gray-500">{job.location}</p>
//             {job.salary && <p className="text-gray-500">Salary: {job.salary}</p>}
//             {job.description && <p className="mt-2">{job.description}</p>}
//             <button
//                 onClick={handleApply}
//                 className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//             >
//                 Apply
//             </button>
//         </div>
//     );
// }


"use client";

import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";

export default function UserDashboard() {
  const { data: session, status } = useSession();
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

  if (status === "loading") return <p>Loading...</p>;
  if (!session) return <p>Please sign in to see jobs.</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">User Dashboard</h1>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* Welcome */}
      <div className="bg-white p-4 rounded mb-6 shadow">
        <h2 className="text-lg font-semibold">Welcome, {session.user.name}</h2>
        <p className="text-gray-500">
          Browse available jobs and apply directly.
        </p>
      </div>

      {/* Jobs List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>
    </div>
  );
}

// Job Card Component
function JobCard({ job }) {
  const { data: session } = useSession();

  const handleApply = async () => {
    if (!session) return alert("Please login first");

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: job._id,
          userId: session.user.id, // or session.user.email
        }),
      });

      if (res.ok) {
        alert(`Successfully applied for ${job.title}`);
      } else {
        const data = await res.json();
        alert(data.message || "Failed to apply");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="bg-white shadow rounded p-4">
      <h3 className="text-xl font-bold">{job.title}</h3>
      <p className="text-gray-500">{job.company}</p>
      <p className="text-gray-500">{job.location}</p>
      {job.salary && <p className="text-gray-500">Salary: {job.salary}</p>}
      {job.description && <p className="mt-2">{job.description}</p>}
      <button
        onClick={handleApply}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Apply
      </button>
    </div>
  );
}
