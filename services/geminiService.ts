
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import type { PassportData } from '../types';
import { GEMINI_MODEL, PASSPORT_EXTRACTION_PROMPT, PASSPORT_EXTRACTION_SCHEMA } from '../constants';

const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
if (!apiKey) {
  throw new Error("VITE_GOOGLE_API_KEY environment variable not set. Please set it in your .env file.");
}

const ai = new GoogleGenAI({ apiKey });

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = error => reject(error);
  });
};

export const extractPassportData = async (imageFile: File): Promise<PassportData> => {
  try {
    const base64Image = await fileToBase64(imageFile);
    
    const imagePart = {
      inlineData: {
        mimeType: imageFile.type,
        data: base64Image,
      },
    };

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        { parts: [imagePart, { text: PASSPORT_EXTRACTION_PROMPT }] }
      ],
      config: {
        responseMimeType: 'application/json',
        responseSchema: PASSPORT_EXTRACTION_SCHEMA,
      },
    });

    const jsonText = response.text.trim();
    if (!jsonText) {
        throw new Error("API returned an empty response. The passport might be unreadable.");
    }

    const parsedData: PassportData = JSON.parse(jsonText);
    return parsedData;

  } catch (error) {
    console.error("Error in Gemini API call:", error);
    if (error instanceof Error) {
        // More specific error messages
        if (error.message.includes('JSON')) {
             throw new Error('Failed to parse the data from the AI. The response was not valid JSON.');
        }
         if (error.message.includes('API_KEY')) {
             throw new Error('The Google AI API key is invalid or missing.');
         }
    }
    throw new Error('An unexpected error occurred while communicating with the AI service.');
  }
};
