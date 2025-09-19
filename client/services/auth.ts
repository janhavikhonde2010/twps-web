// Authentication service with MongoDB Atlas integration

interface User {
  _id: string;
  email: string;
  name: string;
  role: string;
  industry?: string;
  company?: string;
  createdAt: Date;
  lastLogin?: Date;
}

interface AuthResponse {
  success: boolean;
  user?: User;
  token?: string;
  message: string;
}

interface SignUpData {
  name: string;
  email: string;
  password: string;
  company?: string;
  industry?: string;
  role?: string;
}

interface SignInData {
  email: string;
  password: string;
}

class AuthService {
  private baseURL = "/api/auth"; // Backend API endpoint
  private token: string | null = null;
  private user: User | null = null;

  constructor() {
    // Initialize from localStorage if available
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("auth_token");
      const userData = localStorage.getItem("user_data");
      if (userData) {
        try {
          this.user = JSON.parse(userData);
        } catch (error) {
          console.error("Error parsing stored user data:", error);
          this.clearAuthData();
        }
      }
    }
  }

  // Sign up new user
  async signUp(userData: SignUpData): Promise<AuthResponse> {
    try {
      const response = await fetch(`${this.baseURL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      // Check if response is ok before reading body
      if (!response.ok) {
        const errorText = await response.text();
        console.error("Sign up failed:", response.status, errorText);
        return {
          success: false,
          message: `Registration failed: ${response.statusText}`,
        };
      }

      const data: AuthResponse = await response.json();

      if (data.success && data.user && data.token) {
        this.setAuthData(data.user, data.token);
      }

      return data;
    } catch (error) {
      console.error("Sign up error:", error);
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  }

  // Sign in existing user
  async signIn(credentials: SignInData): Promise<AuthResponse> {
    try {
      const response = await fetch(`${this.baseURL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });

      // Check if response is ok before reading body
      if (!response.ok) {
        const errorText = await response.text();
        console.error("Sign in failed:", response.status, errorText);
        return {
          success: false,
          message: `Login failed: ${response.statusText}`,
        };
      }

      const data: AuthResponse = await response.json();

      if (data.success && data.user && data.token) {
        this.setAuthData(data.user, data.token);
      }

      return data;
    } catch (error) {
      console.error("Sign in error:", error);
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  }

  // Sign out user
  async signOut(): Promise<void> {
    try {
      if (this.token) {
        await fetch(`${this.baseURL}/signout`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${this.token}`,
          },
        });
      }
    } catch (error) {
      console.error("Sign out error:", error);
    } finally {
      this.clearAuthData();
    }
  }

  // Get current user
  getCurrentUser(): User | null {
    return this.user;
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return this.token !== null && this.user !== null;
  }

  // Get auth token
  getToken(): string | null {
    return this.token;
  }

  // Refresh user data
  async refreshUser(): Promise<User | null> {
    if (!this.token) return null;

    try {
      const response = await fetch(`${this.baseURL}/profile`, {
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      });

      if (response.ok) {
        const userData = await response.json();
        this.user = userData;
        if (typeof window !== "undefined") {
          localStorage.setItem("user_data", JSON.stringify(userData));
        }
        return userData;
      } else {
        this.clearAuthData();
        return null;
      }
    } catch (error) {
      console.error("Refresh user error:", error);
      this.clearAuthData();
      return null;
    }
  }

  // Update user profile
  async updateProfile(updates: Partial<User>): Promise<AuthResponse> {
    if (!this.token) {
      return {
        success: false,
        message: "Not authenticated",
      };
    }

    try {
      const response = await fetch(`${this.baseURL}/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.token}`,
        },
        body: JSON.stringify(updates),
      });

      const data: AuthResponse = await response.json();

      if (data.success && data.user) {
        this.user = data.user;
        if (typeof window !== "undefined") {
          localStorage.setItem("user_data", JSON.stringify(data.user));
        }
      }

      return data;
    } catch (error) {
      console.error("Update profile error:", error);
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  }

  // Reset password
  async resetPassword(email: string): Promise<AuthResponse> {
    try {
      const response = await fetch(`${this.baseURL}/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      return await response.json();
    } catch (error) {
      console.error("Reset password error:", error);
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  }

  // Verify email
  async verifyEmail(token: string): Promise<AuthResponse> {
    try {
      const response = await fetch(`${this.baseURL}/verify-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token }),
      });

      return await response.json();
    } catch (error) {
      console.error("Verify email error:", error);
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  }

  // Social authentication (Google/Microsoft)
  async socialAuth(
    provider: string,
    email: string,
    name: string,
    profilePicture?: string,
  ): Promise<AuthResponse> {
    try {
      const response = await fetch(`${this.baseURL}/social`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ provider, email, name, profilePicture }),
      });

      // Check if response is ok before reading body
      if (!response.ok) {
        const errorText = await response.text();
        console.error("Social auth failed:", response.status, errorText);
        return {
          success: false,
          message: `Social authentication failed: ${response.statusText}`,
        };
      }

      const data: AuthResponse = await response.json();

      if (data.success && data.user && data.token) {
        this.setAuthData(data.user, data.token);
      }

      return data;
    } catch (error) {
      console.error("Social auth error:", error);
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  }

  // Private methods
  private setAuthData(user: User, token: string): void {
    this.user = user;
    this.token = token;

    if (typeof window !== "undefined") {
      localStorage.setItem("auth_token", token);
      localStorage.setItem("user_data", JSON.stringify(user));
    }
  }

  private clearAuthData(): void {
    this.user = null;
    this.token = null;

    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("user_data");
    }
  }

  // For development/demo purposes - mock authentication
  async mockSignIn(
    email: string,
    industry: string = "Real Estate",
  ): Promise<AuthResponse> {
    const mockUser: User = {
      _id: Date.now().toString(),
      email,
      name: email.split("@")[0],
      role: "user",
      industry,
      company: "Demo Company",
      createdAt: new Date(),
      lastLogin: new Date(),
    };

    const mockToken = `mock_token_${Date.now()}`;

    this.setAuthData(mockUser, mockToken);

    return {
      success: true,
      user: mockUser,
      token: mockToken,
      message: "Successfully signed in (demo mode)",
    };
  }
}

// Export singleton instance
export const authService = new AuthService();

// Export types
export type { User, AuthResponse, SignUpData, SignInData };
