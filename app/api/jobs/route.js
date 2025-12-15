// import connectDB from "@/lib/mongoose";
// import Job from "@/models/Job";

// export async function GET() {
//   await connectDB();
//   const jobs = await Job.find();
//   return Response.json(jobs);
// }

// export async function POST(req) {
//   await connectDB();
//   const data = await req.json();
//   const job = await Job.create(data);
//   return Response.json(job);
// }


import connectDB from "@/lib/mongoose";
import Job from "@/models/Job";

export async function GET() {
  await connectDB();
  const jobs = await Job.find();
  return Response.json(jobs);
}

export async function POST(req) {
  await connectDB();
  const data = await req.json();
  const job = await Job.create(data);
  return Response.json(job);
}
