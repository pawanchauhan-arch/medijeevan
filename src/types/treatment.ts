export interface Treatment {
  id: string;
  slug?: string;

  name?: string;

  description?: string;

  startingPrice?: string;

  currency?: string;

  duration?: string;

  recoveryTime?: string;

  hospitals?: string[];

  image?: string;

  title?: string;

  shortDescription?: string;

  recovery?: string;
}
