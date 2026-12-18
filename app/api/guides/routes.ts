
import { NextRequest, NextResponse } from "next/server";
import {
  getStoredGuides,
  saveStoredGuide,
  deleteStoredGuide
} from "@/lib/file-guides";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function developmentOnly() {
  return process.env.NODE_ENV === "development";
}

export async function GET() {
  if (!developmentOnly()) {
    return NextResponse.json(
      { error: "Unavailable" },
      { status: 404 }
    );
  }

  return NextResponse.json(await getStoredGuides());
}

export async function POST(request: NextRequest) {
  if (!developmentOnly()) {
    return NextResponse.json(
      { error: "Unavailable" },
      { status: 404 }
    );
  }

  try {
    const guide = await request.json();

    if (
      typeof guide.slug !== "string" ||
      typeof guide.title !== "string" ||
      typeof guide.category !== "string" ||
      typeof guide.description !== "string" ||
      typeof guide.content !== "string" ||
      guide.slug.length > 100 ||
      guide.title.length > 150 ||
      guide.content.length > 100000
    ) {
      return NextResponse.json(
        { error: "Invalid guide data." },
        { status: 400 }
      );
    }

    await saveStoredGuide(guide);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error
          ? error.message
          : "Could not save guide."
      },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!developmentOnly()) {
    return NextResponse.json(
      { error: "Unavailable" },
      { status: 404 }
    );
  }

  try {
    const { slug } = await request.json();

    if (typeof slug !== "string") {
      return NextResponse.json(
        { error: "Invalid slug." },
        { status: 400 }
      );
    }

    await deleteStoredGuide(slug);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Could not delete guide." },
      { status: 400 }
    );
  }
}
