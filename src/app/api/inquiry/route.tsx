import { NextRequest, NextResponse } from "next/server";
import { resend } from "../../../lib/mail";
import { EMAIL } from "../../../constants/email";
import { AdminInquiryEmail } from "../../../emails/admin-inquiry";
import { PatientConfirmationEmail } from "../../../emails/patient-confirmation";
import { inquirySchema } from "../../../validation/inquiry";

export async function POST(request: NextRequest) {
  try {
    debugger;
    const body = await request.json();

    const data = inquirySchema.parse(body);

    const referenceId = `MJ-${Date.now()}`;

    // Email to MediJeevan
    await resend.emails.send({
      from: EMAIL.FROM,
      to: EMAIL.TO,
      subject: `🚨 New Inquiry - ${data.fullName}`,
      react: (
        <AdminInquiryEmail
          data={data}
          referenceId={referenceId}
        />
      ),
    });

    // Confirmation Email to Patient
    await resend.emails.send({
      from: EMAIL.FROM,
      to: data.email,
      subject: "We've received your medical inquiry",
      react: (
        <PatientConfirmationEmail
          data={data}
          referenceId={referenceId}
        />
      ),
    });

    return NextResponse.json({
      success: true,
      message: "Inquiry submitted successfully.",
      referenceId,
    });
  } catch (error) {
    console.error("Inquiry API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to submit inquiry.",
      },
      {
        status: 500,
      }
    );
  }
}