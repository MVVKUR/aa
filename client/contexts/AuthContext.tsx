import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: 'customer' | 'staff' | 'admin';
  cif?: string;
  employeeId?: string;
  branch?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (phone: string, password: string) => Promise<{ success: boolean; user?: User; error?: string }>;
  logout: () => void;
  register: (userData: RegisterData) => Promise<{ success: boolean; user?: User; error?: string }>;
  verifyOTP: (phone: string, otp: string) => Promise<{ success: boolean; error?: string }>;
  sendOTP: (phone: string) => Promise<{ success: boolean; error?: string }>;
}

interface RegisterData {
  phone: string;
  name: string;
  email?: string;
  cif?: string;
  customerType: 'individual' | 'corporate';
  password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Failed to parse saved user data:', error);
        localStorage.removeItem('user');
      }
    }
  }, []);

  const login = async (phone: string, password: string) => {
    try {
      // Mock authentication - in real app, this would be an API call
      const mockUsers = [
        {
          id: '1',
          name: 'John Doe',
          phone: '08123456789',
          email: 'john@email.com',
          role: 'customer' as const,
          cif: 'CIF001'
        },
        {
          id: '2',
          name: 'Jane Smith',
          phone: '08123456790',
          role: 'staff' as const,
          employeeId: 'EMP001',
          branch: 'Jakarta Sudirman'
        },
        {
          id: '3',
          name: 'Admin User',
          phone: '08123456791',
          role: 'admin' as const,
          employeeId: 'ADM001',
          branch: 'HQ'
        }
      ];

      const foundUser = mockUsers.find(u => u.phone === phone);
      
      if (!foundUser || password !== '123456') {
        return { success: false, error: 'Invalid phone number or password' };
      }

      setUser(foundUser);
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(foundUser));

      return { success: true, user: foundUser };
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  };

  const register = async (userData: RegisterData) => {
    try {
      // Mock registration
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: userData.name,
        phone: userData.phone,
        email: userData.email,
        role: 'customer',
        cif: userData.cif || `CIF${Math.random().toString(36).substr(2, 6).toUpperCase()}`
      };

      setUser(newUser);
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(newUser));

      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error: 'Registration failed' };
    }
  };

  const sendOTP = async (phone: string) => {
    // Mock OTP sending
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`OTP sent to ${phone}: 123456`);
    return { success: true };
  };

  const verifyOTP = async (phone: string, otp: string) => {
    // Mock OTP verification
    if (otp === '123456') {
      return { success: true };
    }
    return { success: false, error: 'Invalid OTP' };
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      login,
      logout,
      register,
      verifyOTP,
      sendOTP
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
