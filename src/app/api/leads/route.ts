import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Basic validation
    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    if (!body.email.includes("@")) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Create lead
    const lead = await db.lead.create({
      data: {
        entityType: "PROVIDER", // Default, can be overridden
        entityId: body.providerId || "general",
        name: body.name,
        email: body.email,
        phone: body.phone || null,
        message: body.message || null,
        providerId: body.providerId || null,
        packageId: body.packageId || null,
        dateFrom: body.dateFrom ? new Date(body.dateFrom) : null,
        dateTo: body.dateTo ? new Date(body.dateTo) : null,
        kvkkConsent: body.kvkkConsent || false,
      },
    });

    return NextResponse.json({ 
      ok: true, 
      id: lead.id,
      message: "Thank you! We'll contact you soon." 
    });
  } catch (error) {
    console.error("Leads API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}


