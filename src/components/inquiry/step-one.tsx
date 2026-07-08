"use client";

import { Controller, UseFormReturn } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { InquiryFormMethods } from "../../types/inquiry-form";

import { countries } from "../../constants/countries";
import { InquiryFormData } from "../../validation/inquiry";

interface StepOneProps {
  form: InquiryFormMethods;
  next: () => void;
}

export function StepOne({
  form,
  next,
}: StepOneProps) {
  const {
    register,
    control,
    trigger,
    formState: { errors },
  } = form;

  const handleNext = async () => {
  console.log("Continue clicked");

  const valid = await trigger();

  console.log("Is Valid:", valid);
  console.log("Errors:", form.formState.errors);

  if (valid) {
    console.log("Moving to Step 2");
    next();
  }
};

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-slate-900">
          Personal Information
        </h3>

        <p className="mt-2 text-slate-600">
          Tell us a little about yourself so our medical coordinator can contact
          you.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Full Name */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Full Name *
          </label>

          <Input
            placeholder="John Doe"
            {...register("fullName")}
          />

          {errors.fullName && (
            <p className="mt-1 text-sm text-red-500">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Country */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Country *
          </label>

          <Controller
            control={control}
            name="country"
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Country" />
                </SelectTrigger>

                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem
                      key={country}
                      value={country}
                    >
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />

          {errors.country && (
            <p className="mt-1 text-sm text-red-500">
              {errors.country.message}
            </p>
          )}
        </div>

        {/* WhatsApp */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            WhatsApp Number *
          </label>

          <Input
            placeholder="+91 9876543210"
            {...register("whatsapp")}
          />

          {errors.whatsapp && (
            <p className="mt-1 text-sm text-red-500">
              {errors.whatsapp.message}
            </p>
          )}
        </div>

        {/* Email */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Email Address *
          </label>

          <Input
            type="email"
            placeholder="john@example.com"
            {...register("email")}
          />

          {errors.email && (
            <p className="mt-1 text-sm text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Age */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Age
          </label>

          <Input
            type="number"
            placeholder="35"
            {...register("age")}
          />
        </div>

        {/* Gender */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Gender
          </label>

          <Controller
            control={control}
            name="gender"
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Gender" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>
      </div>

      <div className="flex justify-end border-t pt-6">
        <Button
          type="button"
          size="lg"
          onClick={handleNext}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}