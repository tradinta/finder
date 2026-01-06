export type Listing = {
  id: number;
  title: string;
  type: string;
  county: string;
  area: string;
  price: number;
  vacant: number;
  soon: number;
  rating: number;
  image: string;
  tags: string[];
  managedBy: string;
  isVerified: boolean;
  isPopular: boolean;
};
