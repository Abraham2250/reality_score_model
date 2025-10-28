import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = "http://127.0.0.1:8000/users";

// ==========================
// TYPE DEFINITIONS
// ==========================
interface User {
  id: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

// ==========================
// CONTEXT CREATION
// ==========================
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ==========================
// PROVIDER COMPONENT
// ==========================
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();

  // check for existing token on mount
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      setIsLoading(false);
      return;
    }

    const verifyUser = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error('Token invalid');

        const data = await res.json();
        setUser({ id: data.id, email: data.email });
      } catch (err) {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_email');
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    verifyUser();
  }, []);

  // ==========================
  // LOGIN FUNCTION
  // ==========================
  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      const res = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || 'Invalid credentials');
      }

      const data = await res.json();

      // store token
      localStorage.setItem('auth_token', data.access_token);
      localStorage.setItem('user_email', email);

      // set user
      setUser({ id: data.user_id, email });

      toast({
        title: "Welcome back! 👋",
        description: "You've successfully logged in.",
      });

      navigate('/dashboard'); // go to dashboard
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Login failed",
        description: err.message || "Please check your credentials and try again.",
      });
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // ==========================
  // SIGNUP FUNCTION
  // ==========================
  const signup = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      const res = await fetch(`${API_BASE_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || 'Signup failed');
      }

      const data = await res.json();

      // store token
      localStorage.setItem('auth_token', data.access_token);
      localStorage.setItem('user_email', email);

      // set user
      setUser({ id: data.user_id, email });

      toast({
        title: "Account created! 🎉",
        description: "Welcome to RealityScore. Let's help you find balance.",
      });

      navigate('/dashboard');
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Signup failed",
        description: err.message || "Could not create account. Please try again.",
      });
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // ==========================
  // LOGOUT FUNCTION
  // ==========================
  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_email');
    setUser(null);
    toast({ title: "Logged out", description: "See you tomorrow! 👋" });
    navigate('/login');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ==========================
// HOOK
// ==========================
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
