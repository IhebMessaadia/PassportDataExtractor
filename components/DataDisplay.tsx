import React from 'react';
import type { PassportData } from '../types';
import { IconClipboard } from './Icon';

interface DataDisplayProps {
  data: PassportData;
}

interface DisplayFieldProps {
  label: string;
  value: string | null | undefined;
}

const DisplayField: React.FC<DisplayFieldProps> = ({ label, value }) => {
  const [copied, setCopied] = React.useState(false);
  const displayValue = value ?? 'N/A';

  const handleCopy = () => {
    if (value) {
      navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-text-secondary mb-1">{label}</label>
      <div className="relative flex items-center">
        <input
          type="text"
          value={displayValue}
          readOnly
          className={`w-full bg-base-100 border border-base-300 text-text-primary rounded-md shadow-sm p-2 pr-10 focus:outline-none focus:ring-2 focus:ring-brand-primary ${!value && 'italic text-text-secondary'}`}
        />
        {value && (
          <button
            onClick={handleCopy}
            className="absolute right-2 text-gray-400 hover:text-brand-secondary transition-colors"
            title="Copy to clipboard"
          >
            {copied ? <span className="text-xs text-brand-secondary">Copied!</span> : <IconClipboard className="w-5 h-5" />}
          </button>
        )}
      </div>
    </div>
  );
};


export const DataDisplay: React.FC<DataDisplayProps> = ({ data }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
        <DisplayField label="Full Name (English)" value={data.full_name_en} />
        <DisplayField label="Full Name (Native Script)" value={data.full_name_ar} />

        <DisplayField label="Father's Name (English)" value={data.father_name_en} />
        <DisplayField label="Father's Name (Native Script)" value={data.father_name_ar} />

        <DisplayField label="Mother's Name (English)" value={data.mother_name_en} />
        <DisplayField label="Mother's Name (Native Script)" value={data.mother_name_ar} />

        <DisplayField label="Passport Number" value={data.passport_number} />
        <DisplayField label="Personal Number" value={data.personal_number} />
        
        <DisplayField label="Nationality" value={data.nationality} />
        <DisplayField label="Place of Birth" value={data.place_of_birth} />

        <DisplayField label="Date of Birth" value={data.date_of_birth} />
        <DisplayField label="Gender" value={data.gender} />

        <DisplayField label="Date of Issue" value={data.date_of_issue} />
        <DisplayField label="Date of Expiry" value={data.date_of_expiry} />

        <div className="md:col-span-2">
          <DisplayField label="Issuing Authority" value={data.issuing_authority} />
        </div>
      </div>
      
      {data.mrz && (
        <div className="space-y-3 pt-4 border-t border-base-300">
           <h3 className="text-lg font-semibold text-text-primary">Machine Readable Zone (MRZ)</h3>
           <DisplayField label="MRZ Line 1" value={data.mrz[0]} />
           <DisplayField label="MRZ Line 2" value={data.mrz[1]} />
        </div>
      )}
    </div>
  );
};