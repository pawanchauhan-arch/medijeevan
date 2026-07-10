import { InquiryFormData } from "../validation/inquiry";

import {
  Divider,
  EmailFooter,
  EmailHeader,
  EmailLayout,
  EmailSection,
  InfoRow,
} from "./components";

interface PatientConfirmationEmailProps {
  data: InquiryFormData;
  referenceId: string;
}

export function PatientConfirmationEmail({
  data,
  referenceId,
}: PatientConfirmationEmailProps) {
  return (
    <EmailLayout>
      <EmailHeader
        title="Thank You for Contacting MediJeevan"
        subtitle="We've successfully received your medical inquiry."
      />

      <EmailSection title={`Dear ${data.fullName},`}>
        <p
          style={{
            margin: 0,
            lineHeight: 1.7,
            color: "#334155",
          }}
        >
          Thank you for choosing <strong>MediJeevan</strong>.
          <br />
          <br />
          Your medical inquiry has been successfully received by our
          International Patient Care Team.
        </p>
      </EmailSection>

      <Divider />

      <EmailSection title="Your Inquiry">
        <InfoRow
          label="Reference ID :- "
          value={referenceId}
        />

        <InfoRow
          label="Treatment :- "
          value={data.treatment || "-"}
        />

        <InfoRow
          label="Country :- "
          value={data.country}
        />

        <InfoRow
          label="Email :- "
          value={data.email}
        />

        <InfoRow
          label="WhatsApp :- "
          value={data.whatsapp}
        />
      </EmailSection>

      <Divider />

      <EmailSection title="What Happens Next?">
        <ul
          style={{
            margin: 0,
            paddingLeft: 20,
            color: "#334155",
            lineHeight: 1.8,
          }}
        >
          <li>Your medical reports will be reviewed.</li>
          <li>Our specialists will evaluate your case.</li>
          <li>We'll recommend the most suitable hospitals.</li>
          <li>A personalized treatment plan and quotation will be prepared.</li>
          <li>Your dedicated coordinator will contact you within 24 hours.</li>
        </ul>
      </EmailSection>

      <Divider />

      <EmailSection title="Need Immediate Assistance?">
        <p
          style={{
            margin: 0,
            lineHeight: 1.8,
            color: "#334155",
          }}
        >
          📧 support@medijeevan.com
          <br />
          📱 +91 XXXXX XXXXX
          <br />
          🌐 www.medijeevan.com
        </p>
      </EmailSection>

      <EmailFooter />
    </EmailLayout>
  );
}