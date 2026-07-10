import { InquiryFormData } from "../validation/inquiry";

import {
  Divider,
  EmailFooter,
  EmailHeader,
  EmailLayout,
  EmailSection,
  InfoRow,
} from "./components";

interface AdminInquiryEmailProps {
  data: InquiryFormData;
  referenceId: string;
}

export function AdminInquiryEmail({
  data,
  referenceId,
}: AdminInquiryEmailProps) {
  return (
    <EmailLayout>
      <EmailHeader
        title="🚨 New Medical Inquiry"
        subtitle="A new patient has submitted a medical inquiry."
      />

      <EmailSection title="👤 Patient Information">
        <InfoRow
          label="Reference ID"
          value={referenceId}
        />

        <InfoRow
          label="Full Name"
          value={data.fullName}
        />

        <InfoRow
          label="Country"
          value={data.country}
        />

        <InfoRow
          label="WhatsApp"
          value={data.whatsapp}
        />

        <InfoRow
          label="Email"
          value={data.email}
        />

        <InfoRow
          label="Age"
          value={data.age || "-"}
        />

        <InfoRow
          label="Gender"
          value={data.gender || "-"}
        />
      </EmailSection>

      <Divider />

      <EmailSection title="🏥 Medical Information">
        <InfoRow
          label="Treatment"
          value={data.treatment || "-"}
        />

        <InfoRow
          label="Preferred Hospital"
          value={data.preferredHospital || "-"}
        />

        <InfoRow
          label="Previous Surgery"
          value={data.previousSurgery || "-"}
        />

        <InfoRow
          label="Current Medications"
          value={data.medications || "-"}
        />
      </EmailSection>

      <Divider />

      <EmailSection title="🩺 Medical Condition">
        <p
          style={{
            margin: 0,
            lineHeight: 1.7,
            color: "#334155",
          }}
        >
          {data.medicalCondition || "-"}
        </p>
      </EmailSection>

      <Divider />

      <EmailSection title="📝 Additional Notes">
        <p
          style={{
            margin: 0,
            lineHeight: 1.7,
            color: "#334155",
          }}
        >
          {data.additionalNotes || "-"}
        </p>
      </EmailSection>

      <Divider />

      <EmailSection title="📅 Submission Information">
        <InfoRow
          label="Submitted At"
          value={new Date().toLocaleString("en-IN", {
            dateStyle: "long",
            timeStyle: "short",
          })}
        />

        <InfoRow
          label="Source"
          value="MediJeevan Website"
        />
      </EmailSection>

      <EmailFooter />
    </EmailLayout>
  );
}