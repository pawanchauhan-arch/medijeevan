import { useForm } from "react-hook-form";
import { InquiryFormData } from "../validation/inquiry";

export type InquiryFormMethods = ReturnType<
  typeof useForm<InquiryFormData>
>;