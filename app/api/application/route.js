import connectDB from "@/lib/mongoose";
import Application from "@/models/Application";

export async function POST(req) {
  await connectDB();
  const { jobId, userId } = await req.json();

  // Optional: check if user already applied
  const exists = await Application.findOne({ jobId, userId });
  if (exists) return Response.json({ message: "Already applied" }, { status: 400 });

  const application = await Application.create({ jobId, userId });
  return Response.json(application);
}
