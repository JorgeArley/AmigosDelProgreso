interface IconConfig {
  primaryIcon: string;
  secondaryIcon: string;
  primaryColor: string;
  secondaryColor: string;
}

export interface ServiceCardProps {
  data: {
    title: string;
    subtitle: string;
    description: string;
    number: string;
    linkText: string;
    linkHref: string;
    iconConfig: IconConfig;
  };
}
