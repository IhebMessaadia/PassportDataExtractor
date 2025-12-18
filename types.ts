export interface PassportData {
  full_name_ar: string | null;
  full_name_en: string | null;
  father_name_en: string | null;
  father_name_ar: string | null;
  mother_name_en: string | null;
  mother_name_ar: string | null;
  passport_number: string | null;
  nationality: string | null;
  date_of_birth: string | null;
  place_of_birth: string | null;
  gender: 'M' | 'F' | 'X' | null;
  date_of_issue: string | null;
  date_of_expiry: string | null;
  issuing_authority: string | null;
  personal_number: string | null;
  mrz: (string | null)[] | null;
}