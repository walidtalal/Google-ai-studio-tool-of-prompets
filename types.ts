
export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface Tool {
  id: string;
  label: string;
  input_notes?: string;
}

export interface Section {
  label: string;
  description?: string;
  tools: Tool[];
}

export interface HomeCardConfig {
  id: string;
  title_ar: string;
  title_en: string;
  subtitle_ar: string;
  color: string;
  shape: string;
  icon: string;
}
