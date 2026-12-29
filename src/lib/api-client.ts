import { createVideoInput } from "@/features/video/schema";

type FetchOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: any;
  headers?: Record<string, string>;
};

class ApiClient {
  private async fetch<T>(endpoint: string, options: FetchOptions): Promise<T> {
    const { method = "GET", body, headers = {} } = options;

    const defaultHeaders = {
      "Content-Type": "application/json",
      ...headers,
    };

    const response = await fetch(`/api${endpoint}`, {
      method,
      body: body ? JSON.stringify(body) : undefined,
      headers: defaultHeaders,
    });

    if (!response.ok) {
      const err = await response.text();
      throw new ApiClientError(err);
    }

    return (await response.json()) as T;
  }

  async getVideos() {
    return await this.fetch<createVideoInput[]>("/videos", {});
  }

  async getVideo(id: string) {
    return await this.fetch<createVideoInput>(`/videos/${id}`, {});
  }

  async createVideo(crreateVideoData: createVideoInput): Promise<createVideoInput> {
    return await this.fetch("/videos", {
      body: crreateVideoData,
      method: "POST",
    });
  }
}

class ApiClientError<T> extends Error {
  constructor(
    message: string,
    public errors?: T,
  ) {
    super(message);
  }
}

export const apiClient = new ApiClient();
