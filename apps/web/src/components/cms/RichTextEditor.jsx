import React from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const RichTextEditor = ({ label, value, onChange, placeholder, className }) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && <Label>{label}</Label>}
      <Textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || "Enter content here..."}
        className="min-h-[100px] font-sans text-sm"
      />
      <p className="text-xs text-muted-foreground">Basic HTML tags supported (e.g., &lt;b&gt;, &lt;br&gt;, &lt;p&gt;).</p>
    </div>
  );
};

export default RichTextEditor;