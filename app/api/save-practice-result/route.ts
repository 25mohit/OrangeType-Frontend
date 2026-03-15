import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = await request.json();

  console.log("save-practice-result", payload);

  return NextResponse.json({
    success: true,
    message: "Practice result saved",
  });
}
