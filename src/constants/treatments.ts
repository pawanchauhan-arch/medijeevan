import { Treatment } from "../types/treatment";

export const treatments: Treatment[] = [
  {
    id: "1",
    slug: "kidney-transplant",
    title: "Kidney Transplant",
    shortDescription:
      "Advanced kidney transplant procedures performed by experienced transplant surgeons at leading hospitals.",
    image: "/images/treatments/kidney-transplant.jpg",
    startingPrice: "$13,500",
    duration: "10–14 Days",
    recovery: "8–12 Weeks",
  },
  {
    id: "2",
    slug: "liver-transplant",
    title: "Liver Transplant",
    shortDescription:
      "Comprehensive liver transplant care using advanced surgical techniques and multidisciplinary teams.",
    image: "/images/treatments/liver-transplant.jpg",
    startingPrice: "$28,000",
    duration: "14–21 Days",
    recovery: "3–6 Months",
  },
  {
    id: "3",
    slug: "heart-bypass-surgery",
    title: "Heart Bypass Surgery",
    shortDescription:
      "State-of-the-art cardiac surgery performed by internationally recognized heart specialists.",
    image: "/images/treatments/heart-bypass.jpg",
    startingPrice: "$6,500",
    duration: "7–10 Days",
    recovery: "6–8 Weeks",
  },
  {
    id: "4",
    slug: "bone-marrow-transplant",
    title: "Bone Marrow Transplant",
    shortDescription:
      "Specialized bone marrow transplant programs with comprehensive patient care and follow-up.",
    image: "/images/treatments/bone-marrow.jpeg",
    startingPrice: "$22,000",
    duration: "21–30 Days",
    recovery: "3–6 Months",
  },
  {
    id: "5",
    slug: "cancer-treatment",
    title: "Cancer Treatment",
    shortDescription:
      "Personalized oncology treatment plans including chemotherapy, radiation therapy, and surgery.",
    image: "/images/treatments/cancer-treatment.jpg",
    startingPrice: "$4,500",
    duration: "Varies",
    recovery: "Treatment Dependent",
  },
  {
    id: "6",
    slug: "orthopedic-surgery",
    title: "Orthopedic Surgery",
    shortDescription:
      "Joint replacement, spine surgery, and sports injury treatments using minimally invasive techniques.",
    image: "/images/treatments/orthopedic.jpg",
    startingPrice: "$5,000",
    duration: "5–7 Days",
    recovery: "6–12 Weeks",
  },
];
