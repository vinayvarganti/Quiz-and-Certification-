export interface User {
  id: string
  username: string
  email?: string
  createdAt?: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

const STORAGE_KEY_USER = "auth_user"
const STORAGE_KEY_TOKEN = "auth_token"

export function saveUser(user: User): void {
  localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user))
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null
  const stored = localStorage.getItem(STORAGE_KEY_USER)
  return stored ? JSON.parse(stored) : null
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem(STORAGE_KEY_TOKEN)
}

export function logout(): void {
  localStorage.removeItem(STORAGE_KEY_USER)
  localStorage.removeItem(STORAGE_KEY_TOKEN)
}

export function login(email: string, name: string): User {
  const user: User = {
    id: `user_${Date.now()}`,
    username: name,
    email,
    createdAt: new Date().toISOString(),
  }
  saveUser(user)
  return user
}

export async function loginWithBackend(username: string, password: string): Promise<{ user: User; token: string }> {
  const response = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  })

  if (!response.ok) {
    const data = await response.json()
    throw new Error(data.error || "Login failed")
  }

  const data = await response.json()
  
  // Save token and user to localStorage
  localStorage.setItem(STORAGE_KEY_TOKEN, data.token)
  localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(data.user))
  
  return data
}
