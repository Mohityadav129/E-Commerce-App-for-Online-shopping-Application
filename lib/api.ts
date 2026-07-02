import config from "./config";

export const apiClient = {
  baseUrl:
    config.apiBaseUrl || "http://localhost:3000",

  async request(
    endpoint: string,
    options: RequestInit = {}
  ) {
    try {
      const url = `${this.baseUrl}${endpoint}`;

      const defaultOptions: RequestInit = {
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
      };

      const response = await fetch(url, {
        ...defaultOptions,
        ...options,
      });

      return response;
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  },

  // Convenience methods
  get: (
    endpoint: string,
    options?: RequestInit
  ) =>
    apiClient.request(endpoint, {
      ...options,
      method: "GET",
    }),

  post: (
    endpoint: string,
    data?: any,
    options?: RequestInit
  ) =>
    apiClient.request(endpoint, {
      ...options,
      method: "POST",
      body: data
        ? JSON.stringify(data)
        : undefined,
    }),

  put: (
    endpoint: string,
    data?: any,
    options?: RequestInit
  ) =>
    apiClient.request(endpoint, {
      ...options,
      method: "PUT",
      body: data
        ? JSON.stringify(data)
        : undefined,
    }),

  delete: (
    endpoint: string,
    options?: RequestInit
  ) =>
    apiClient.request(endpoint, {
      ...options,
      method: "DELETE",
    }),
};

export default apiClient;