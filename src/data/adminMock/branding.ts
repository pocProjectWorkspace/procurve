export interface BrandingConfig {
  companyName: string;
  logoUrl: string;
  primaryColor: string;
  darkModeDefault: boolean;
  font: string;
}

export const initialBranding: BrandingConfig = {
  companyName: "HireOps AI",
  logoUrl: "",
  primaryColor: "#14B8A6",
  darkModeDefault: false,
  font: "Inter",
};

export const fontOptions = ["Inter", "DM Sans", "Plus Jakarta Sans", "Manrope", "Satoshi", "Geist"];
