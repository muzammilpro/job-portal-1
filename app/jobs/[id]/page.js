"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";

export default function JobDetailPage() {
    const { id } = useParams(); // get dynamic job id
    const { data: session } = useSession();
    const [job, setJob] = useState(null);

    // Fetch job details
    useEffect(() => {
        const fetchJob = async () => {
            const res = await fetch(`/api/jobs/${id}`);
            if (res.ok) {
                const data = await res.json();
                setJob(data);
            }
        };
        fetchJob();
    }, [id]);

    if (!job) return <p className="p-6">Loading...</p>;

    // Apply handler
    const handleApply = async () => {
        if (!session) return alert("Please sign in to apply");

        try {
            const res = await fetch("/api/applications", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ jobId: job._id, userId: session.user.id }),
            });

            if (res.ok) alert(`Successfully applied for ${job.title}`);
            else {
                const data = await res.json();
                alert(data.message || "Failed to apply");
            }
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
                <h1 className="text-3xl font-bold mb-4">{job.title}</h1>
                <p className="text-gray-500 mb-1">Company: {job.company}</p>
                <p className="text-gray-500 mb-1">Location: {job.location}</p>
                {job.salary && <p className="text-gray-500 mb-1">Salary: {job.salary}</p>}
                {job.description && (
                    <p className="mt-4 text-gray-700">{job.description}</p>
                )}
                <button
                    onClick={handleApply}
                    className="mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                >
                    Apply Now
                </button>
            </div>
        </div>
    );
}
