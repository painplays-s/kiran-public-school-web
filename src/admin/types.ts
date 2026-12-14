export type FieldType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'date'
  | 'checkbox'
  | 'select'
  | 'image'
  | 'file'
  | 'email'
  | 'tel';

export interface SelectOption {
  label: string;
  value: string;
}

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  help?: string;
  options?: SelectOption[];
  optionsFrom?: 'noticeCategories' | 'galleryCategories' | 'icons';
  rows?: number;
  maxLength?: number;
  full?: boolean;
}

export type ColumnType = 'text' | 'boolean' | 'image' | 'date' | 'badge';

export interface ColumnConfig {
  key: string;
  label: string;
  sortable?: boolean;
  type?: ColumnType;
  align?: 'left' | 'right' | 'center';
}

export interface FilterConfig {
  key: string;
  label: string;
  type: 'boolean' | 'text';
  options?: SelectOption[];
  optionsFrom?: 'noticeCategories' | 'galleryCategories';
}

export interface ResourceConfig {
  key: string;
  label: string;
  singular: string;
  description?: string;
  group: 'Content' | 'Site';
  columns: ColumnConfig[];
  fields: FieldConfig[];
  defaultSort?: { key: string; dir: 'asc' | 'desc' };
  searchable?: boolean;
  searchPlaceholder?: string;
  filters?: FilterConfig[];
  orderable?: boolean;
  allowCreate?: boolean;
  allowDelete?: boolean;
  exportCsv?: boolean;
}

export interface AdminOptions {
  noticeCategories: string[];
  galleryCategories: string[];
  reload: () => void;
}
