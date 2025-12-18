
import React from 'react';
import { IconDocumentText } from './Icon';

export const WelcomeMessage: React.FC = () => {
    return (
        <div className="text-center py-10 px-4">
            <IconDocumentText className="mx-auto h-16 w-16 text-brand-primary opacity-50" />
            <h2 className="mt-6 text-2xl font-bold tracking-tight text-text-primary">
                Welcome to the Passport Data Extractor
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-text-secondary">
                To get started, please upload or take a picture of your passport. The programm will analyze the document and extract key information into structured fields.
            </p>
            <div className="mt-8 text-left max-w-md mx-auto bg-base-100 p-4 rounded-lg border border-base-300">
                <h3 className="font-semibold text-text-primary">Tips for best results:</h3>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm text-text-secondary">
                    <li>Use a clear, high-resolution image.</li>
                    <li>Ensure the passport page is flat and well-lit.</li>
                    <li>Avoid reflections and shadows over the text.</li>
                    <li>Make sure all text, especially the MRZ code at the bottom, is visible.</li>
                </ul>
            </div>
        </div>
    );
}
