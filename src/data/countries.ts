export interface Country {
  code: string;
  name: string;
  nameAr: string;
  dialCode: string;
  flag: string;
  placeholder: string;
}

export const countries: Country[] = [
  { code: "AE", name: "United Arab Emirates", nameAr: "الإمارات", dialCode: "+971", flag: "🇦🇪", placeholder: "5X XXX XXXX" },
  { code: "SA", name: "Saudi Arabia", nameAr: "السعودية", dialCode: "+966", flag: "🇸🇦", placeholder: "5X XXX XXXX" },
  { code: "IN", name: "India", nameAr: "الهند", dialCode: "+91", flag: "🇮🇳", placeholder: "XXXXX XXXXX" },
  { code: "PK", name: "Pakistan", nameAr: "باكستان", dialCode: "+92", flag: "🇵🇰", placeholder: "3XX XXXXXXX" },
  { code: "BD", name: "Bangladesh", nameAr: "بنغلاديش", dialCode: "+880", flag: "🇧🇩", placeholder: "1XXX XXXXXX" },
  { code: "PH", name: "Philippines", nameAr: "الفلبين", dialCode: "+63", flag: "🇵🇭", placeholder: "9XX XXX XXXX" },
  { code: "EG", name: "Egypt", nameAr: "مصر", dialCode: "+20", flag: "🇪🇬", placeholder: "1X XXXX XXXX" },
  { code: "JO", name: "Jordan", nameAr: "الأردن", dialCode: "+962", flag: "🇯🇴", placeholder: "7X XXX XXXX" },
  { code: "LB", name: "Lebanon", nameAr: "لبنان", dialCode: "+961", flag: "🇱🇧", placeholder: "XX XXX XXX" },
  { code: "KW", name: "Kuwait", nameAr: "الكويت", dialCode: "+965", flag: "🇰🇼", placeholder: "XXXX XXXX" },
  { code: "QA", name: "Qatar", nameAr: "قطر", dialCode: "+974", flag: "🇶🇦", placeholder: "XXXX XXXX" },
  { code: "BH", name: "Bahrain", nameAr: "البحرين", dialCode: "+973", flag: "🇧🇭", placeholder: "XXXX XXXX" },
  { code: "OM", name: "Oman", nameAr: "عُمان", dialCode: "+968", flag: "🇴🇲", placeholder: "XXXX XXXX" },
  { code: "US", name: "United States", nameAr: "الولايات المتحدة", dialCode: "+1", flag: "🇺🇸", placeholder: "(XXX) XXX-XXXX" },
  { code: "GB", name: "United Kingdom", nameAr: "المملكة المتحدة", dialCode: "+44", flag: "🇬🇧", placeholder: "7XXX XXXXXX" },
  { code: "CA", name: "Canada", nameAr: "كندا", dialCode: "+1", flag: "🇨🇦", placeholder: "(XXX) XXX-XXXX" },
  { code: "AU", name: "Australia", nameAr: "أستراليا", dialCode: "+61", flag: "🇦🇺", placeholder: "4XX XXX XXX" },
  { code: "DE", name: "Germany", nameAr: "ألمانيا", dialCode: "+49", flag: "🇩🇪", placeholder: "1XX XXXXXXX" },
  { code: "FR", name: "France", nameAr: "فرنسا", dialCode: "+33", flag: "🇫🇷", placeholder: "6 XX XX XX XX" },
  { code: "IQ", name: "Iraq", nameAr: "العراق", dialCode: "+964", flag: "🇮🇶", placeholder: "7XX XXX XXXX" },
  { code: "SY", name: "Syria", nameAr: "سوريا", dialCode: "+963", flag: "🇸🇾", placeholder: "9XX XXX XXX" },
  { code: "YE", name: "Yemen", nameAr: "اليمن", dialCode: "+967", flag: "🇾🇪", placeholder: "7XX XXX XXX" },
  { code: "LK", name: "Sri Lanka", nameAr: "سريلانكا", dialCode: "+94", flag: "🇱🇰", placeholder: "7X XXX XXXX" },
  { code: "NP", name: "Nepal", nameAr: "نيبال", dialCode: "+977", flag: "🇳🇵", placeholder: "98X XXXXXXX" },
  { code: "NG", name: "Nigeria", nameAr: "نيجيريا", dialCode: "+234", flag: "🇳🇬", placeholder: "8XX XXX XXXX" },
  { code: "KE", name: "Kenya", nameAr: "كينيا", dialCode: "+254", flag: "🇰🇪", placeholder: "7XX XXXXXX" },
  { code: "ZA", name: "South Africa", nameAr: "جنوب أفريقيا", dialCode: "+27", flag: "🇿🇦", placeholder: "XX XXX XXXX" },
];

export function getCountryByCode(code: string): Country | undefined {
  return countries.find(c => c.code === code);
}

export function toE164(dialCode: string, national: string): string {
  const digits = national.replace(/\D/g, "");
  return `${dialCode}${digits}`;
}

export function isValidE164(phone: string): boolean {
  return /^\+[1-9]\d{6,14}$/.test(phone);
}
