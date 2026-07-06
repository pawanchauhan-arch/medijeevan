export interface Treatment {
  id: string;
  slug: string;

  name: string;

  description: string;

  startingPrice: number;

  currency: string;

  duration: string;

  recoveryTime: string;

  hospitals: string[];

  image: string;
}