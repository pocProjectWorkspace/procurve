export interface GlobalSettings {
  timezone: string;
  locale: string;
  dateFormat: string;
  currency: string;
  emailNotifications: boolean;
  smsNotifications: boolean;
  whatsappNotifications: boolean;
}

export const initialGlobalSettings: GlobalSettings = {
  timezone: "Asia/Dubai",
  locale: "en",
  dateFormat: "DD/MM/YYYY",
  currency: "AED",
  emailNotifications: true,
  smsNotifications: false,
  whatsappNotifications: true,
};

export const timezoneOptions = [
  "Asia/Dubai", "Asia/Kolkata", "Asia/Singapore", "Europe/London",
  "Europe/Berlin", "America/New_York", "America/Los_Angeles", "Australia/Sydney",
];

export const localeOptions = [
  { value: "en", label: "English" },
  { value: "ar", label: "العربية" },
  { value: "hi", label: "हिन्दी" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
];

export const dateFormatOptions = ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"];
export const currencyOptions = ["AED", "USD", "EUR", "GBP", "INR", "SGD"];
