import { NextRequest, NextResponse } from "next/server";

export default function ThankYouPage() {
  return (
    <main className="container mx-auto py-20">
      <h1 className="text-4xl font-bold">
        Thank you!
      </h1>

      <p className="mt-4">
        Your inquiry has been submitted successfully.
      </p>
    </main>
  );
}