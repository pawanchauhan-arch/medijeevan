"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { inquirySchema, InquiryFormData } from "../../validation/inquiry";

import { InquiryStepper } from "./inquiry-stepper";
import { StepOne } from "./step-one";
import { StepTwo } from "./step-two";
import { StepThree } from "./step-three";

export function InquiryForm() {
  const [step, setStep] = useState(1);

  const form = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema) as any,

    mode: "onTouched",

    defaultValues: {
      // Step 1
      fullName: "",
      country: "",
      whatsapp: "",
      email: "",
      age: "",
      gender: "",

      // Step 2
      treatment: "",
      medicalCondition: "",
      preferredHospital: "",
      previousSurgery: "",
      medications: "",
      additionalNotes: "",

      // Step 3
      reports: undefined,
      consent: true,
    },
  });

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-bold text-slate-900">
        Request a Free Medical Opinion
      </h2>

      <p className="mt-3 text-slate-600">
        Complete the form below to receive a personalized treatment plan from
        our medical experts.
      </p>

      <div className="mt-10">
        <InquiryStepper currentStep={step} />
      </div>

      <div className="mt-8">
        {step === 1 && <StepOne form={form} next={() => setStep(2)} />}

        {step === 2 && (
          <StepTwo
            form={form}
            next={() => setStep(3)}
            previous={() => setStep(1)}
          />
        )}

        {step === 3 && <StepThree form={form} previous={() => setStep(2)} />}
      </div>
    </div>
  );
}
