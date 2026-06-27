export type StatusCategory = '1xx' | '2xx' | '3xx' | '4xx' | '5xx';

export interface StatusCode {
  code: number;
  name: string;
  shortDescription: string;
  category: StatusCategory;
  detailedDescription: string;
  realWorldExample: string;
  requestExample: string;
  responseExample: string;
  color: string;
  bgColor: string;
}

export interface CategoryInfo {
  key: StatusCategory | 'all';
  label: string;
  color: string;
  bgColor: string;
}
