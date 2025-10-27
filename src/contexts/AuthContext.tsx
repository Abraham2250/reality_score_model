/**
 * AuthContext - Manages user authentication state across the app
 * 
 * EDIT THIS FILE TO:
 * - Connect to your actual backend API endpoints
 * - Add additional user profile fields
 * - Implement refresh token logic
 * - Add password reset functionality
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';

// ============================================
// TYPE DEFINITIONS
// ============================================

interface User {
  id: string;
  email: string;
  // TODO: Add more user fields as needed (name, avatar, etc.)
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

// ============================================
// CONTEXT CREATION
// ============================================

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ============================================
// AUTH PROVIDER COMPONENT
// ============================================

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Check for existing auth token on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('auth_token');
      
      if (token) {
        // TODO: Validate token with backend API
        // For now, we'll just check if token exists
        try {
          // PLACEHOLDER: Replace with actual API call
          // const response = await fetch('/api/auth/verify', {
          //   headers: { 'Authorization': `Bearer ${token}` }
          // });
          
          // Mock user data - REPLACE WITH REAL API RESPONSE
          const mockUser = {
            id: '1',
            email: localStorage.getItem('user_email') || 'user@example.com'
          };
          
          setUser(mockUser);
        } catch (error) {
          // If token is invalid, clear it
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user_email');
        }
      }
      
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  /**
   * LOGIN FUNCTION
   * TODO: Connect to your FastAPI /api/auth/login endpoint
   */
  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);

      // PLACEHOLDER API CALL - REPLACE WITH YOUR BACKEND
      // const response = await fetch('/api/auth/login', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email, password })
      // });

      // MOCK SUCCESS RESPONSE - REMOVE WHEN BACKEND IS READY
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
      
      const mockToken = 'mock_jwt_token_' + Date.now();
      const mockUser = { id: '1', email };

      // Store authentication data
      localStorage.setItem('auth_token', mockToken);
      localStorage.setItem('user_email', email);
      setUser(mockUser);

      toast({
        title: "Welcome back! 👋",
        description: "You've successfully logged in.",
      });

    } catch (error) {
      toast({
        variant: "destructive",
        title: "Login failed",
        description: "Please check your credentials and try again.",
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * SIGNUP FUNCTION
   * TODO: Connect to your FastAPI /api/auth/register endpoint
   */
  const signup = async (email: string, password: string) => {
    try {
      setIsLoading(true);

      // PLACEHOLDER API CALL - REPLACE WITH YOUR BACKEND
      // const response = await fetch('/api/auth/register', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email, password })
      // });

      // MOCK SUCCESS RESPONSE - REMOVE WHEN BACKEND IS READY
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
      
      const mockToken = 'mock_jwt_token_' + Date.now();
      const mockUser = { id: '1', email };

      // Store authentication data
      localStorage.setItem('auth_token', mockToken);
      localStorage.setItem('user_email', email);
      setUser(mockUser);

      toast({
        title: "Account created! 🎉",
        description: "Welcome to RealityScore. Let's help you find balance.",
      });

    } catch (error) {
      toast({
        variant: "destructive",
        title: "Signup failed",
        description: "Could not create account. Please try again.",
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * LOGOUT FUNCTION
   */
  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_email');
    setUser(null);
    
    toast({
      title: "Logged out",
      description: "See you tomorrow! 👋",
    });
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      isLoading, 
      login, 
      signup, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

// ============================================
// HOOK TO USE AUTH CONTEXT
// ============================================

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
