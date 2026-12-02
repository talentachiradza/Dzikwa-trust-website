import {
  FileText, Table2, Presentation, Image, Archive, Video, Music, File, Award, BookOpen
} from 'lucide-react';

export const getFileTypeIconComponent = (typeOrExt) => {
  const t = (typeOrExt || '').toLowerCase();
  
  if (t === 'pdf') return FileText;
  if (t === 'word' || ['doc', 'docx', 'rtf'].includes(t)) return FileText;
  if (t === 'excel' || ['xls', 'xlsx', 'csv'].includes(t)) return Table2;
  if (t === 'powerpoint' || ['ppt', 'pptx'].includes(t)) return Presentation;
  if (t === 'image' || ['jpg', 'jpeg', 'png', 'gif', 'svg', 'webp', 'bmp'].includes(t)) return Image;
  if (t === 'archive' || ['zip', 'rar', '7z', 'tar', 'gz'].includes(t)) return Archive;
  if (t === 'video' || ['mp4', 'mov', 'avi', 'mkv', 'webm'].includes(t)) return Video;
  if (t === 'audio' || ['mp3', 'wav', 'm4a', 'ogg'].includes(t)) return Music;
  
  // Specific fallbacks that might be mapped by getFileTypeIcon
  if (t === 'certificate') return Award;
  if (t === 'guide') return BookOpen;

  return FileText;
};