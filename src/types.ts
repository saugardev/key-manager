export interface WriteKeyRequest {
  id: string;
  key: string;
}

export interface WriteKeyResponse {
  success: boolean;
  message: string;
}

export interface ReadKeyResponse {
  id: string;
  key: string;
}

export interface ErrorResponse {
  error: string;
}

export interface HealthResponse {
  status: string;
  timestamp: string;
}
