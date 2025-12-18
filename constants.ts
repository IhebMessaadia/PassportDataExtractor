import { Type } from '@google/genai';

export const GEMINI_MODEL = 'gemini-2.5-flash';

export const PASSPORT_EXTRACTION_PROMPT = `
You are a highly accurate document data extraction assistant, specifically trained to extract structured information from images or scans of passports issued by any country.

Analyze the visual and textual content of the provided passport image and return the following data fields in the specified JSON format.

Instructions:
1.  Utilize OCR to meticulously read all text on the passport, including any non-Latin script (for example Arabic, Cyrillic or Chinese) as well as Latin characters.
2.  For the full name, father's name, and mother's name, provide both the native-script version (the *_ar fields) and the Latin-character version (the *_en fields) when they are present. If the passport only shows Latin characters, return null for the native-script fields. Many passports do not show parents' names; return null in that case.
3.  For nationality, place of birth, and issuing authority, extract the most complete value available (preferring the English version if both languages are present).
4.  If a field's value (including parental names) is not clearly visible or present in the image, you MUST return null for that field. Do not guess or fabricate information.
5.  Format all dates strictly as YYYY-MM-DD.
6.  For 'gender', return 'M', 'F', or 'X'.
7.  The MRZ (Machine Readable Zone) consists of two lines. Return them as an array of two strings. If not present, return null.
8.  Ensure your final output is a single, valid JSON object that strictly adheres to the provided schema.
`;

export const PASSPORT_EXTRACTION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    full_name_ar: { type: Type.STRING, description: 'The full name of the passport holder in the native non-Latin script (e.g. Arabic), if shown.', nullable: true },
    full_name_en: { type: Type.STRING, description: 'The full name of the passport holder in English/Latin characters.', nullable: true },
    father_name_en: { type: Type.STRING, description: "The father's name in English/Latin characters.", nullable: true },
    father_name_ar: { type: Type.STRING, description: "The father's name in the native non-Latin script (e.g. Arabic), if shown.", nullable: true },
    mother_name_en: { type: Type.STRING, description: "The mother's name in English/Latin characters.", nullable: true },
    mother_name_ar: { type: Type.STRING, description: "The mother's name in the native non-Latin script (e.g. Arabic), if shown.", nullable: true },
    passport_number: { type: Type.STRING, description: 'The passport number.', nullable: true },
    nationality: { type: Type.STRING, description: 'The nationality of the holder as written on the passport (e.g., TUNISIAN, FRENCH).', nullable: true },
    date_of_birth: { type: Type.STRING, description: 'Date of birth in YYYY-MM-DD format.', nullable: true },
    place_of_birth: { type: Type.STRING, description: 'The city or region of birth (e.g., Damascus).', nullable: true },
    gender: { type: Type.STRING, description: 'Gender (M, F, or X).', nullable: true },
    date_of_issue: { type: Type.STRING, description: 'Date of passport issue in YYYY-MM-DD format.', nullable: true },
    date_of_expiry: { type: Type.STRING, description: 'Date of passport expiry in YYYY-MM-DD format.', nullable: true },
    issuing_authority: { type: Type.STRING, description: 'The authority that issued the passport.', nullable: true },
    personal_number: { type: Type.STRING, description: 'The national or personal identification number, if available.', nullable: true },
    mrz: {
      type: Type.ARRAY,
      description: 'The two lines of the Machine Readable Zone at the bottom of the passport.',
      items: { type: Type.STRING },
      nullable: true,
    },
  },
  required: [
    'full_name_ar', 'full_name_en', 'father_name_en', 'father_name_ar', 'mother_name_en', 'mother_name_ar',
    'passport_number', 'nationality', 'date_of_birth', 'place_of_birth', 'gender', 'date_of_issue',
    'date_of_expiry', 'issuing_authority', 'personal_number', 'mrz'
  ]
};