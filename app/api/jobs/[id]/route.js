// import connectDB from "@/lib/mongoose";
// import Job from "@/models/Job";

// export async function GET(req, { params }) {
//     await connectDB();

//     // Unwrap params.id
//     const id = await params.id;


//     const job = await Job.findById(id);
//     if (!job) return Response.json({ message: "Job not found" }, { status: 404 });

//     return Response.json(job);
// }



// import connectDB from "@/lib/mongoose";
// import Job from "@/models/Job";

// export async function GET(req, { params }) {
//   try {
//     await connectDB();

//     const { id } = params; // Get id directly, no await
//     const job = await Job.findById(id);

//     if (!job) {
//       return new Response(
//         JSON.stringify({ message: "Job not found" }),
//         { status: 404 }
//       );
//     }

//     return new Response(JSON.stringify(job), { status: 200 });
//   } catch (error) {
//     console.error(error);
//     return new Response(
//       JSON.stringify({ message: "Failed to fetch job" }),
//       { status: 500 }
//     );
//   }
// }


// import connectDB from "@/lib/mongoose";
// import Job from "@/models/Job";

// export async function GET(req, { params }) {
//   try {
//     await connectDB();

//     const { id } = params; // do NOT await
//     const job = await Job.findById(id);

//     if (!job) {
//       return new Response(
//         JSON.stringify({ message: "Job not found" }),
//         { status: 404 }
//       );
//     }

//     return new Response(JSON.stringify(job), { status: 200 });
//   } catch (error) {
//     console.error(error);
//     return new Response(
//       JSON.stringify({ message: "Failed to fetch job" }),
//       { status: 500 }
//     );
//   }
// }



import connectDB from "@/lib/mongoose";
import Job from "@/models/Job";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export async function GET(req, context) {
  try {
    // ✅ connect DB
    await connectDB();

    // ✅ unwrap params (IMPORTANT)
    const { id } = await context.params;

    // ✅ validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid Job ID" },
        { status: 400 }
      );
    }

    // ✅ find job
    const job = await Job.findById(id);

    if (!job) {
      return NextResponse.json(
        { message: "Job not found" },
        { status: 404 }
      );
    }

    // ✅ success
    return NextResponse.json(job, { status: 200 });

  } catch (error) {
    return NextResponse.json(
      {
        message: "Server error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
