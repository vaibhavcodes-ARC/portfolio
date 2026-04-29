import { NextResponse } from "next/server";
import { after } from "next/server";
import { saveToMongo, sendEmail, appendToSheet } from "@/lib/contact-services";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { name, email, message } = data;

    // Basic Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill all fields" },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    // Fire and forget heavy tasks using Next.js `after` API
    // This runs after the response is sent, preventing any delay for the user
    after(() => {
      // Run all tasks concurrently in the background
      Promise.allSettled([
        saveToMongo(data),
        sendEmail(data),
        appendToSheet(data)
      ]).then((results) => {
        // Log results of background tasks
        results.forEach((result, index) => {
          const task = ["MongoDB", "Email", "Sheets"][index];
          if (result.status === "rejected") {
            console.error(`❌ Background Task [${task}] Failed:`, result.reason);
          }
        });
      });
    });

    // Return immediate success response (< 1s)
    return NextResponse.json(
      { success: true, message: "Request received! I will get back to you soon." },
      { status: 201 }
    );
    
  } catch (error: unknown) {
    console.error("Contact API Critical Error:", error);
    return NextResponse.json(
      { error: "Unable to process request. Please try again later." },
      { status: 500 }
    );
  }
}
