export type User = {
  _id: string;
  name: string;
  email: string;

  role: "user" | "vendor";

  hasAccess: boolean;
  isVerified: boolean;

  createdAt: string;
  updatedAt: string;
};
