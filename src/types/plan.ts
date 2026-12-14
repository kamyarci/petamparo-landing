export type PlanFeature = {
  label: string;
  included: boolean;
};

export type Plan = {
  name: string;
  price: number;
  description: string;
  features: PlanFeature[];
  highlighted: boolean;
};
