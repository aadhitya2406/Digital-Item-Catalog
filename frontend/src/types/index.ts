export interface Item {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  image_url?: string;
}

export interface SubmissionRequest {
  name: string;
  email: string;
  message: string;
}

export interface SubmissionResponse {
  success: boolean;
  message: string;
  submission_id?: number;
}

export interface ApiError {
  detail: string;
}