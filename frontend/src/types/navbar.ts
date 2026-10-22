import type { LucideIcon } from "lucide-react";

export type SubMenuLinkType = {
  title: string;
  url: string;
  icon?: LucideIcon;
};

export type MenuLinkType = {
  title: string;
  url: string;
  items?: SubMenuLinkType[];
};

export type NavbarPropsTypes = {
  logo?: {
    icon: string;
    url: string;
    alt?: string;
    title: string;
  };

  menu?: MenuLinkType[];

  auth?: {
    appointment: {
      title: string;
      url: string;
    };
  };

  isMenu?: boolean;
};
