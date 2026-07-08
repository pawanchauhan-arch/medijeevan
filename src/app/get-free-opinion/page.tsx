import {
  InquiryHero,
  InquiryForm,
  TrustPanel,
} from "../../components/inquiry";
import { Container } from "../../components/common/container";

export default function GetFreeOpinionPage() {
  return (
    <section className="bg-slate-50 py-16 lg:py-24">
      <Container>
        <InquiryHero />

        <div className="mt-16 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <TrustPanel />
          </div>

          <div className="lg:col-span-3">
            <InquiryForm />
          </div>
        </div>
      </Container>
    </section>
  );
}