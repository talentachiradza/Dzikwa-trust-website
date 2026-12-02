export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const validatePhone = (phone) => {
  const re = /^\+?[\d\s-]{10,}$/;
  return re.test(String(phone));
};

export const validateRequired = (value) => {
  return value !== null && value !== undefined && String(value).trim() !== '';
};

export const validateMonthlyAmount = (amount) => {
  const num = parseFloat(amount);
  return !isNaN(num) && num > 0;
};

export const getFormErrors = (formData, requiredFields) => {
  const errors = {};
  requiredFields.forEach(field => {
    if (!validateRequired(formData[field])) {
      errors[field] = 'This field is required';
    }
  });
  return errors;
};

export const validatePdfFile = (file, maxSizeMB = 10) => {
  if (!file) return { valid: false, error: 'No file selected' };
  if (file.type !== 'application/pdf') return { valid: false, error: 'Only PDF files are allowed' };
  if (file.size > maxSizeMB * 1024 * 1024) return { valid: false, error: `File size exceeds ${maxSizeMB}MB` };
  return { valid: true };
};

export const validateFileSize = (file, maxSizeMB = 50) => {
  if (!file) return { valid: false, error: 'No file selected' };
  if (file.size > maxSizeMB * 1024 * 1024) {
    return { valid: false, error: `File size exceeds ${maxSizeMB}MB limit` };
  }
  return { valid: true };
};

export const getFileExtension = (filename) => {
  if (!filename) return '';
  const parts = filename.split('.');
  return parts.length > 1 ? parts.pop().toLowerCase() : '';
};

export const getFileTypeCategory = (filename) => {
  const ext = getFileExtension(filename);
  if (['pdf'].includes(ext)) return 'PDF';
  if (['doc', 'docx', 'rtf'].includes(ext)) return 'Word';
  if (['xls', 'xlsx', 'csv'].includes(ext)) return 'Excel';
  if (['ppt', 'pptx'].includes(ext)) return 'PowerPoint';
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp'].includes(ext)) return 'Image';
  if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) return 'Archive';
  if (['mp4', 'mov', 'avi', 'mkv', 'webm'].includes(ext)) return 'Video';
  if (['mp3', 'wav', 'm4a', 'ogg'].includes(ext)) return 'Audio';
  return 'Other';
};

export const getFileTypeLabel = (filename) => {
  const category = getFileTypeCategory(filename);
  const map = {
    'PDF': 'PDF Document',
    'Word': 'Word Document',
    'Excel': 'Excel Spreadsheet',
    'PowerPoint': 'PowerPoint Presentation',
    'Image': 'Image File',
    'Archive': 'Archive File',
    'Video': 'Video File',
    'Audio': 'Audio File',
    'Other': 'Document'
  };
  return map[category] || 'Document';
};

export const getFileTypeIcon = (fileType) => {
  if (!fileType) return 'document';
  const type = fileType.toLowerCase();
  
  if (type.includes('pdf')) return 'pdf';
  if (type.includes('word') || type.includes('doc')) return 'word';
  if (type.includes('excel') || type.includes('xls') || type.includes('csv')) return 'excel';
  if (type.includes('powerpoint') || type.includes('ppt')) return 'powerpoint';
  if (type.includes('image') || type.match(/(jpg|jpeg|png|gif)/)) return 'image';
  if (type.includes('archive') || type.match(/(zip|rar|7z)/)) return 'archive';
  if (type.includes('video') || type.match(/(mp4|mov|avi)/)) return 'video';
  if (type.includes('audio') || type.match(/(mp3|wav|m4a)/)) return 'audio';
  if (type.includes('certificate')) return 'certificate';
  if (type.includes('guide')) return 'guide';
  
  return 'document';
};