const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Get auth token from localStorage
const getAuthToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("auth_token");
  }
  return null;
};

// API request helper
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || "Request failed");
  }

  return response.json();
};

// Auth API
export const authAPI = {
  signup: (data: { name: string; email: string; password: string }) =>
    apiRequest("/auth/signup", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  login: (data: { email: string; password: string }) =>
    apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getMe: () => apiRequest("/auth/me"),
};

// Profile API
export const profileAPI = {
  getProfile: () => apiRequest("/profile"),

  getQuizHistory: () => apiRequest("/profile/history"),

  getCertificates: () => apiRequest("/profile/certificates"),

  getCertificateById: (certificateId: string) => apiRequest(`/profile/certificate/${certificateId}`),

  updateProfile: (data: { name: string }) =>
    apiRequest("/profile", {
      method: "PUT",
      body: JSON.stringify(data),
    }),
};

// Quiz API
export const quizAPI = {
  getAllQuizzes: () => apiRequest("/quiz"),

  getQuizById: (id: string) => apiRequest(`/quiz/${id}`),

  getQuizQuestions: (id: string) => apiRequest(`/quiz/${id}/questions`),

  createQuiz: (data: any) =>
    apiRequest("/quiz", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  addQuestions: (quizId: string, questions: any[]) =>
    apiRequest(`/quiz/${quizId}/questions`, {
      method: "POST",
      body: JSON.stringify({ questions }),
    }),
};

// Result API
export const resultAPI = {
  submitQuiz: (data: { quizId: string; answers: Record<number, number> }) =>
    apiRequest("/result/submit", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getUserResults: () => apiRequest("/result/user"),

  getResultById: (id: string) => apiRequest(`/result/${id}`),
};
