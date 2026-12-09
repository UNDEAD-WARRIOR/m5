export interface ApiResponse<T> {
  total: number;
  skip: number;
  limit: number;
  users?: T[];
  posts?: T[];
}

export interface ApiError {
  message: string;
  status?: number;
}
