"use client";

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

export function StepThree({ form, previous }: StepThreeProps) {
  const {
    control,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = form;

  const files = watch("reports");

  const onSubmit = async (data: InquiryFormData) => {
    console.log(data);

    // Next Step
    // await fetch("/api/contact", {
    //   method: "POST",
    //   body: JSON.stringify(data),
    // });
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
              onChange={(e) => {
                field.onChange(e.target.files);
              }}
            />
          )}
        />

        {files && files.length > 0 && (
          <div className="mt-6 rounded-xl bg-green-50 p-4 text-left">
            <p className="font-medium text-green-700">Selected Files</p>

            <ul className="mt-2 space-y-1 text-sm text-green-600">
              {Array.from(files).map((file: any, index) => (
                <li key={index}>• {file.name}</li>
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
              setValue("consent", checked === true, {
                shouldValidate: true,
              })
            }
          />

          <span className="text-sm text-slate-600">
            I consent to Medi storing my information and sharing it with partner
            hospitals for medical evaluation.
          </span>
        </label>

        {errors.consent && (
          <p className="mt-2 text-sm text-red-500">{errors.consent.message}</p>
        )}
      </div>

      {/* Information */}

      <div className="rounded-xl border border-teal-200 bg-teal-50 p-4">
        <p className="text-sm text-teal-900">
          Our medical coordinators usually respond within
          <strong> 24 hours </strong>
          after reviewing your reports.
        </p>
      </div>

      {/* Footer */}

      <div className="flex justify-between border-t pt-6">
        <Button type="button" variant="outline" onClick={previous}>
          Previous
        </Button>

        <Button type="button" onClick={handleSubmit(onSubmit)}>
          Submit Inquiry
        </Button>
      </div>
    </div>
  );
}
