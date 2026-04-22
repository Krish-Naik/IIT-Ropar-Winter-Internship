export interface TransferRequest {
  fromCustomerId: string;
  toCustomerId: string;
  points: number;
}

export interface ApiResponse<T = any> {
  status: "success" | "error";
  data?: T;
  error?: string;
}
