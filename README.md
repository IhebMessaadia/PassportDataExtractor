# Passport Data Extractor

A web app that reads a photo or scan of a passport from any country and extracts its fields into structured JSON. It uses **Google Gemini 2.5 Flash** (multimodal) for OCR, reading both Latin characters and native scripts such as Arabic, and is built with **React 19**, **TypeScript** and **Vite**.

<!-- Add a screenshot: put an image in a docs/ folder and uncomment the line below -->
<!-- ![App](docs/screenshot.png) -->

## Features

- Upload a passport image and preview it
- Works with passports from any country
- Extracts 16 fields: names in Latin characters and in the native script when shown (including father's and mother's names, where the passport lists them), passport number, nationality, date and place of birth, gender, issue and expiry dates, issuing authority, personal number and the two MRZ lines
- Output follows a strict JSON schema; fields that aren't clearly visible come back as `null` instead of being guessed
- Dates are normalized to `YYYY-MM-DD`

## How it works

The image is base64-encoded in the browser and sent to Gemini together with an extraction prompt and a response schema (`constants.ts`). Gemini returns JSON that matches the `PassportData` type (`types.ts`), and the app displays it.

## Tech stack

| Layer | Technology |
|---|---|
| UI | React 19, TypeScript |
| Build | Vite 6 |
| AI | Google Gemini API (`@google/genai`) |

## Getting started

Requires Node.js 18 or later and a [Gemini API key](https://aistudio.google.com/apikey).

```bash
git clone https://github.com/IhebMessaadia/PassportDataExtractor.git
cd PassportDataExtractor
npm install
cp .env.example .env     # then put your API key in .env
npm run dev
```

## Known limitations

The API key is read on the client side (`VITE_` variables are bundled into the browser code). That's fine for local use, but a public deployment should send requests through a small backend so the key stays secret.

## Author

**Iheb Messaadia**: [GitHub](https://github.com/IhebMessaadia)
