import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';

interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
  permissions: string[];
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  hasRole: (role: string) => boolean;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (token && savedUser) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // ✅ MOCK LOGIN - No backend call (because security is disabled)
  const login = async (username: string, password: string) => {
    try {
      // Mock user data - any username/password works
      const mockUser: User = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        username: username,
        email: username.includes('@') ? username : `${username}@teknowxa.com`,
        firstName: username.split('@')[0] || 'Demo',
        lastName: 'User',
        roles: ['ROLE_ADMIN', 'ROLE_VIEWER'],
        permissions: ['*']
      };

      // Store token and user
      localStorage.setItem('token', 'mock-jwt-token-' + Date.now());
      localStorage.setItem('user', JSON.stringify(mockUser));

      // Set axios default header
      axios.defaults.headers.common['Authorization'] = `Bearer mock-token`;

      setUser(mockUser);

      // Small delay to simulate network request
      await new Promise(resolve => setTimeout(resolve, 500));

    } catch (error: any) {
      console.error('Login failed:', error);
      throw new Error('Login failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };

  const hasRole = (role: string): boolean => {
    return user?.roles?.includes(role) || false;
  };

  const hasPermission = (permission: string): boolean => {
    return user?.permissions?.includes(permission) || false;
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      isAuthenticated: !!user,
      login,
      logout,
      hasRole,
      hasPermission
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

// import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
// import axios from 'axios';
//
// interface User {
//   id: string;
//   username: string;
//   email: string;
//   firstName: string;
//   lastName: string;
//   roles: string[];
//   permissions: string[];
// }
//
// interface AuthContextType {
//   user: User | null;
//   loading: boolean;
//   isAuthenticated: boolean;
//   login: (username: string, password: string) => Promise<void>;
//   logout: () => void;
//   hasRole: (role: string) => boolean;
//   hasPermission: (permission: string) => boolean;
// }
//
// const AuthContext = createContext<AuthContextType | undefined>(undefined);
//
// // ✅ FIXED: Remove /api from baseURL (backend has /api prefix in controllers)
// const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';
//
// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);
//
//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     const savedUser = localStorage.getItem('user');
//
//     if (token && savedUser) {
//       axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//       setUser(JSON.parse(savedUser));
//     }
//     setLoading(false);
//   }, []);
//
//   // ✅ REAL LOGIN - Call backend API
//   const login = async (username: string, password: string) => {
//     try {
//       const response = await axios.post(`${API_URL}/api/v1/auth/login`, {
//         usernameOrEmail: username,
//         password: password
//       });
//
//       const { accessToken, user: userData } = response.data;
//
//       // Store token and user
//       localStorage.setItem('token', accessToken);
//       localStorage.setItem('user', JSON.stringify(userData));
//
//       // Set axios default header
//       axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
//
//       setUser(userData);
//     } catch (error: any) {
//       console.error('Login failed:', error);
//       throw new Error(error.response?.data?.message || 'Login failed');
//     }
//   };
//
//   const logout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     delete axios.defaults.headers.common['Authorization'];
//     setUser(null);
//   };
//
//   const hasRole = (role: string): boolean => {
//     return user?.roles?.includes(role) || false;
//   };
//
//   const hasPermission = (permission: string): boolean => {
//     return user?.permissions?.includes(permission) || false;
//   };
//
//   return (
//     <AuthContext.Provider value={{
//       user,
//       loading,
//       isAuthenticated: !!user,
//       login,
//       logout,
//       hasRole,
//       hasPermission
//     }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }
//
// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error('useAuth must be used within AuthProvider');
//   return context;
// };