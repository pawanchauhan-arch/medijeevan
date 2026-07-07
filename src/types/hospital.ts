export interface Hospital {
  id: string;
  slug: string;

  name: string;

  city: string;

  image: string;

  accreditation: string[];

  specialties: string[];

  beds: number;

  doctors: number;

  established: number;

  description: string;
}