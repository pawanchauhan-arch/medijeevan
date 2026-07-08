"use client";

import { Controller } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { treatments } from "../../constants/treatments";
import { InquiryFormMethods } from "../../types/inquiry-form";

interface StepTwoProps {
  form: InquiryFormMethods;
  next: () => void;
  previous: () => void;
}

export function StepTwo({
  form,
  next,
  previous,
}: StepTwoProps) {
  const {
    register,
    control,
    trigger,
    formState: { errors },
  } = form;

  const handleNext = async () => {
    const valid = await trigger([
      "treatment",
      "medicalCondition",
      "preferredHospital",
      "previousSurgery",
      "medications",
      "additionalNotes",
    ]);

    if (valid) {
      next();
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h3 className="text-2xl font-bold text-slate-900">
          Medical Information
        </h3>

        <p className="mt-2 text-slate-600">
          Help our doctors understand your medical condition before reviewing
          your reports.
        </p>
      </div>

      {/* Form */}
      <div className="grid gap-6">
        {/* Treatment */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Treatment Required
          </label>

          <Controller
            control={control}
            name="treatment"
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Treatment (Optional)" />
                </SelectTrigger>

                <SelectContent>
                  {treatments.map((treatment) => (
                    <SelectItem
                      key={treatment.id}
                      value={treatment.slug}
                    >
                      {treatment.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />

          {errors.treatment && (
            <p className="mt-1 text-sm text-red-500">
              {errors.treatment.message}
            </p>
          )}
        </div>

        {/* Medical Condition */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Describe Your Medical Condition *
          </label>

          <textarea
            rows={5}
            placeholder="Please describe your symptoms, diagnosis, or reason for seeking treatment."
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
            {...register("medicalCondition")}
          />

          {errors.medicalCondition && (
            <p className="mt-1 text-sm text-red-500">
              {errors.medicalCondition.message}
            </p>
          )}
        </div>

        {/* Preferred Hospital */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Preferred Hospital
          </label>

          <Input
            placeholder="Apollo, Fortis, Max Healthcare..."
            {...register("preferredHospital")}
          />
        </div>

        {/* Previous Surgery */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Previous Surgery
          </label>

          <textarea
            rows={3}
            placeholder="Mention any previous surgeries (Optional)"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
            {...register("previousSurgery")}
          />
        </div>

        {/* Current Medications */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Current Medications
          </label>

          <textarea
            rows={3}
            placeholder="List your current medications (Optional)"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
            {...register("medications")}
          />
        </div>

        {/* Additional Notes */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Additional Notes
          </label>

          <textarea
            rows={4}
            placeholder="Any additional information you'd like to share..."
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
            {...register("additionalNotes")}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between border-t pt-6">
        <Button
          type="button"
          variant="outline"
          onClick={previous}
        >
          Previous
        </Button>

        <Button
          type="button"
          onClick={handleNext}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}