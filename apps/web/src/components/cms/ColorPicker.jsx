import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const ColorPicker = ({ label, value, onChange }) => {
  const safeValue = value && value.startsWith('#') ? value : '#000000';

  const handleTextChange = (e) => {
    let val = e.target.value;
    if (val.length > 0 && !val.startsWith('#')) {
        val = '#' + val;
    }
    onChange(val);
  };

  return (
    <div className="space-y-2">
      {label && <Label>{label}</Label>}
      <div className="flex gap-2 items-center">
        <Input
          type="color"
          value={safeValue}
          onChange={(e) => onChange(e.target.value)}
          className="w-12 h-10 p-1 cursor-pointer"
        />
        <Input
          type="text"
          value={value || ''}
          onChange={handleTextChange}
          placeholder="#000000"
          className="w-28 font-mono"
        />
      </div>
    </div>
  );
};

export default ColorPicker;