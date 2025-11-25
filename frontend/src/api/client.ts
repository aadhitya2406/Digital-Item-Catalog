import { Item, SubmissionRequest, SubmissionResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

class ApiClient {
  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.detail || `HTTP error! status: ${response.status}`
        );
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  }

  async getItems(search?: string, category?: string): Promise<Item[]> {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (category) params.append('category', category);
    
    const queryString = params.toString();
    const endpoint = `/items${queryString ? `?${queryString}` : ''}`;
    
    return this.request<Item[]>(endpoint);
  }

  async getItem(id: number): Promise<Item> {
    return this.request<Item>(`/items/${id}`);
  }

  async submitItemRequest(
    itemId: number,
    submission: SubmissionRequest
  ): Promise<SubmissionResponse> {
    return this.request<SubmissionResponse>(`/items/${itemId}/submit`, {
      method: 'POST',
      body: JSON.stringify(submission),
    });
  }
}

export const apiClient = new ApiClient();