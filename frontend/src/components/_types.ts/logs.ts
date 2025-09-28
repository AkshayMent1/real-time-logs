
export interface Log {
  _id?: string;
  id?: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR';
  service: 'auth' | 'payments' | 'notifications';
  message: string;
}

export interface FiltersState {
  level: string;
  service: string;
  q: string;
}