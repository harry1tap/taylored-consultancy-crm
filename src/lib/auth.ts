export interface User {
  email: string;
  name: string;
}

export interface AuthResult {
  success: boolean;
  user?: User;
  error?: string;
}

const DEMO_USER = {
  email: "harry@elyv8.agency",
  password: "password123",
  name: "Harry Taylor"
};

const AUTH_TOKEN_KEY = "auth_token";
const AUTH_USER_KEY = "auth_user";

export function authenticate(email: string, password: string): AuthResult {
  if (email === DEMO_USER.email && password === DEMO_USER.password) {
    const user = { email: DEMO_USER.email, name: DEMO_USER.name };
    const token = btoa(JSON.stringify({ user, timestamp: Date.now() }));
    
    if (typeof window !== "undefined") {
      // Store in localStorage
      localStorage.setItem(AUTH_TOKEN_KEY, token);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
      
      // Also store in cookies for server-side access
      document.cookie = `auth_token=${token}; path=/; max-age=86400; SameSite=Lax`;
      document.cookie = `auth_user=${JSON.stringify(user)}; path=/; max-age=86400; SameSite=Lax`;
    }
    
    return { success: true, user };
  }
  
  return { success: false, error: "Invalid email or password" };
}

export function logout(): void {
  if (typeof window !== "undefined") {
    // Remove from localStorage
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
    
    // Remove from cookies
    document.cookie = "auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie = "auth_user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  }
}

export function getStoredAuth(): { token: string | null; user: User | null } {
  if (typeof window === "undefined") {
    return { token: null, user: null };
  }
  
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  const userStr = localStorage.getItem(AUTH_USER_KEY);
  
  let user: User | null = null;
  if (userStr) {
    try {
      user = JSON.parse(userStr);
    } catch {
      // Invalid stored user data
      localStorage.removeItem(AUTH_USER_KEY);
      localStorage.removeItem(AUTH_TOKEN_KEY);
    }
  }
  
  return { token, user };
}

export function isAuthenticated(): boolean {
  const { token } = getStoredAuth();
  return token !== null;
}