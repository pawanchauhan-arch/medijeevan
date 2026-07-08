interface InquiryStepperProps {
  currentStep: number;
}

const steps = [
  {
    number: 1,
    title: "Personal Information",
  },
  {
    number: 2,
    title: "Medical Details",
  },
  {
    number: 3,
    title: "Upload & Submit",
  },
];

export function InquiryStepper({
  currentStep,
}: InquiryStepperProps) {
  return (
    <div className="mb-12">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div
            key={step.number}
            className="flex flex-1 items-center"
          >
            <div className="flex flex-col items-center">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-semibold transition-all ${
                  currentStep >= step.number
                    ? "bg-teal-700 text-white"
                    : "bg-slate-200 text-slate-500"
                }`}
              >
                {step.number}
              </div>

              <span
                className={`mt-3 text-sm font-medium ${
                  currentStep >= step.number
                    ? "text-teal-700"
                    : "text-slate-500"
                }`}
              >
                {step.title}
              </span>
            </div>

            {index !== steps.length - 1 && (
              <div
                className={`mx-4 h-1 flex-1 rounded ${
                  currentStep > step.number
                    ? "bg-teal-700"
                    : "bg-slate-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}