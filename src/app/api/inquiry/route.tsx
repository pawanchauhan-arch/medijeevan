import { NextRequest, NextResponse } from "next/server";
import { resend } from "../../../lib/mail";
import { EMAIL } from "../../../constants/email";
import { AdminInquiryEmail } from "../../../emails/admin-inquiry";
import { PatientConfirmationEmail } from "../../../emails/patient-confirmation";
import { inquirySchema } from "../../../validation/inquiry";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
     const referenceId = `MJ-${Date.now()}`;
    const uploadedFiles = formData.getAll("reports") as File[];

    const data = inquirySchema.parse({
      fullName: formData.get("fullName") as string,
      country: formData.get("country") as string,
      whatsapp: formData.get("whatsapp") as string,
      email: formData.get("email") as string,
      age: formData.get("age") as string,
      gender: formData.get("gender") as string,
      treatment: formData.get("treatment") as string,
      medicalCondition: formData.get("medicalCondition") as string,
      preferredHospital: formData.get("preferredHospital") as string,
      previousSurgery: formData.get("previousSurgery") as string,
      medications: formData.get("medications") as string,
      additionalNotes: formData.get("additionalNotes") as string,
      consent: formData.get("consent") === "true"
    });


    const attachments = await Promise.all(
      uploadedFiles
        .filter((file) => file.size > 0)
        .map(async (file) => ({
          filename: file.name,
          content: Buffer.from(await file.arrayBuffer()),
        })),
    );
   

    await resend.emails.send({
      from: EMAIL.FROM,
      to: EMAIL.TO,
      subject: `🚨 New Inquiry - ${data.fullName}`,
      react: <AdminInquiryEmail data={data} referenceId={referenceId} />,
      attachments,
    });

    await resend.emails.send({
      from: EMAIL.FROM,
      to: data.email,
      subject: "We've received your medical inquiry",
      react: <PatientConfirmationEmail data={data} referenceId={referenceId} />,
    });

    return NextResponse.json({
      success: true,
      message: "Inquiry submitted successfully.",
      referenceId,
    });
  } catch (error) {

    return NextResponse.json(
      {
        success: false,
        message: "Failed to submit inquiry.",
      },
      {
        status: 500,
      },
    );
  }
}
