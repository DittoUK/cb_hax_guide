
import { NextRequest, NextResponse } from "next/server";
import {
  getStoredGuides,
  saveStoredGuide,
  deleteStoredGuide
} from "@/lib/file-guides";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function unavailable() {
  return NextResponse.json(
    { error: "API is only available in development." },
    { status: 403 }
  );
}

export async function GET() {
  if (process.env.NODE_ENV !== "development") {
    return unavailable();
  }

  try {
    const guides = await getStoredGuides();
    return NextResponse.json(guides);
  } catch (error) {
    console.error("GET guides error:", error);

    return NextResponse.json(
      { error: "Could not load guides." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return unavailable();
  }

  try {
    const guide = await request.json();

    if (
      !guide ||
      typeof guide.slug !== "string" ||
      typeof guide.title !== "string" ||
      typeof guide.category !== "string" ||
      typeof guide.description !== "string" ||
      typeof guide.content !== "string"
    ) {
      return NextResponse.json(
        { error: "Invalid guide information." },
        { status: 400 }
      );
    }

    await saveStoredGuide(guide);

    return NextResponse.json({
      success: true,
      message: "Guide saved successfully."
    });
  } catch (error) {
    console.error("POST guides error:", error);

    return NextResponse.json(
      {
        error: error instanceof Error
          ? error.message
          : "Could not save guide."
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return unavailable();
  }

  try {
    const { slug } = await request.json();

    await deleteStoredGuide(slug);

    return NextResponse.json({
      success: true
    });
  } catch (error) {
    console.error("DELETE guides error:", error);

    return NextResponse.json(
      { error: "Could not delete guide." },
      { status: 500 }
    );
  }
}
