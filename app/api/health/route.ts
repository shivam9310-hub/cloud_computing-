import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    roll_no: "2500320101078",
    problem: "Problem 2 - CloudWise",
    commit: process.env.VERCEL_GIT_COMMIT_SHA || "local",
  });
}
