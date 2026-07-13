"use client";

import { useState } from "react";
import { Controller } from "react-hook-form";
import { Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import { InquiryFormMethods } from "../../types/inquiry-form";
import { InquiryFormData } from "../../validation/inquiry";

interface StepThreeProps {
  form: InquiryFormMethods;
  previous: () => void;
}
import { useRouter } from "next/navigation";
export function StepThree({ form, previous }: StepThreeProps) {
  const {
    control,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = form;
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const files = watch("reports");

  const onSubmit = async (data: InquiryFormData) => {
    try {
      setIsSubmitting(true);

      const formData = new FormData();
      formData.append("fullName", data.fullName);
      formData.append("country", data.country);
      formData.append("whatsapp", data.whatsapp);
      formData.append("email", data.email);
      formData.append("age", data.age || "");
      formData.append("gender", data.gender || "");
      formData.append("treatment", data?.treatment ?? "");
      formData.append("medicalCondition", data.medicalCondition ?? "");
      formData.append("preferredHospital", data.preferredHospital || "");
      formData.append("previousSurgery", data.previousSurgery || "");
      formData.append("medications", data.medications || "");
      formData.append("additionalNotes", data.additionalNotes || "");

      // Step 3
      formData.append("consent", String(data.consent));

      // Reports
      if (data.reports) {
        Array.from(data.reports).forEach((file) => {
          formData.append("reports", file as any);
        });
      }

      const response = await fetch("/api/inquiry", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to submit inquiry.");
      }

      const result = await response.json();

      console.log("Inquiry Submitted:", result);

      router.push(`/thank-you?ref=${result.referenceId}`);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Heading */}

      <div>
        <h3 className="text-2xl font-bold text-slate-900">Upload Reports</h3>

        <p className="mt-2 text-slate-600">
          Upload your medical reports so our specialists can review your case.
        </p>
      </div>

      {/* Upload */}

      <div className="rounded-2xl border-2 border-dashed border-slate-300 p-10 text-center transition hover:border-teal-600">
        <Upload className="mx-auto mb-4 h-10 w-10 text-teal-700" />

        <p className="font-semibold">Upload Medical Reports</p>

        <p className="mt-2 text-sm text-slate-500">
          PDF, JPG, JPEG or PNG (Multiple files supported)
        </p>

        <Controller
          control={control}
          name="reports"
          render={({ field }) => (
            <input
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png"
              className="mt-6 block w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-teal-700 file:px-4 file:py-2 file:text-white hover:file:bg-teal-800"
              onChange={(e) => field.onChange(e.target.files)}
            />
          )}
        />

        {files && files.length > 0 && (
          <div className="mt-6 rounded-xl bg-green-50 p-4 text-left">
            <p className="font-medium text-green-700">Selected Files</p>

            <ul className="mt-2 space-y-1 text-sm text-green-600">
              {Array.from(files).map((file, index) => (
                <li key={index}>• {(file as File).name}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Consent */}

      <div className="rounded-xl bg-slate-50 p-5">
        <label className="flex items-start gap-3">
          <Checkbox
            checked={watch("consent")}
            onCheckedChange={(checked) =>
              setValue("consent", true, {
                shouldValidate: true,
              })
            }
          />

          <span className="text-sm text-slate-600">
            I consent to MediJeevan storing my information and securely sharing
            it with partner hospitals for medical evaluation.
          </span>
        </label>

        {errors.consent && (
          <p className="mt-2 text-sm text-red-500">{errors.consent.message}</p>
        )}
      </div>

      {/* Notice */}

      <div className="rounded-xl border border-teal-200 bg-teal-50 p-4">
        <p className="text-sm text-teal-900">
          Our medical coordinators usually respond within
          <strong> 24 hours </strong>
          after reviewing your inquiry.
        </p>
      </div>

      {/* Footer */}

      <div className="flex justify-between border-t pt-6">
        <Button
          type="button"
          variant="outline"
          onClick={previous}
          disabled={isSubmitting}
        >
          Previous
        </Button>

        <Button
          type="button"
          disabled={isSubmitting}
          onClick={handleSubmit(onSubmit)}
        >
          {isSubmitting ? "Submitting..." : "Submit Inquiry"}
        </Button>
      </div>
    </div>
  );
}
