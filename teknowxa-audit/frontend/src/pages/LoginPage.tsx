import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Shield, Mail, Lock, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // ✅ MOCK LOGIN - NO BACKEND CALL
    // Koi bhi username/password daalo, login ho jayega
    if (username && password) {
      // Mock user data
      const mockUser = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        username: username,
        email: username.includes('@') ? username : `${username}@teknowxa.com`,
        firstName: username.split('@')[0] || 'Demo',
        lastName: 'User',
        roles: ['ROLE_ADMIN', 'ROLE_VIEWER'],
        permissions: ['*']
      };

      // Save to localStorage
      localStorage.setItem('token', 'mock-jwt-token-' + Date.now());
      localStorage.setItem('user', JSON.stringify(mockUser));

      showToast('Login successful!', 'success');

      // Small delay for toast to show
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);

      setLoading(false);
      return;
    }

    showToast('Please enter username and password', 'error');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Teknowxa Audit</h1>
          <p className="text-slate-400 mt-1">Enterprise Audit Platform</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-slate-800/40 backdrop-blur-sm rounded-xl border border-slate-700 p-6">
          <div className="mb-4">
            <label className="block text-sm text-slate-400 mb-1">Username or Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                placeholder="Enter any username"
                required
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm text-slate-400 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-12 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                placeholder="Enter any password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <div className="mt-4 text-center text-xs text-slate-500">
            Any username/password works (Mock Login)
          </div>
        </form>
      </div>
    </div>
  );
}



// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { useToast } from '../contexts/ToastContext';
// import { Shield, Mail, Lock, Eye, EyeOff } from 'lucide-react';
//
// export default function Login() {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const { login } = useAuth();  // ✅ Use AuthContext's login
//   const { showToast } = useToast();
//   const navigate = useNavigate();
//
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//
//     try {
//       // ✅ Call AuthContext's login - this will set user state
//       await login(username, password);
//       showToast('Login successful!', 'success');
//       navigate('/dashboard');
//     } catch (error: any) {
//       showToast(error.response?.data?.message || 'Invalid credentials', 'error');
//     } finally {
//       setLoading(false);
//     }
//   };
//
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
//       <div className="w-full max-w-md">
//         <div className="text-center mb-8">
//           <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
//             <Shield className="w-8 h-8 text-white" />
//           </div>
//           <h1 className="text-2xl font-bold text-white">Teknowxa Audit</h1>
//           <p className="text-slate-400 mt-1">Enterprise Audit Platform</p>
//         </div>
//
//         <form onSubmit={handleSubmit} className="bg-slate-800/40 backdrop-blur-sm rounded-xl border border-slate-700 p-6">
//           <div className="mb-4">
//             <label className="block text-sm text-slate-400 mb-1">Username or Email</label>
//             <div className="relative">
//               <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
//               <input
//                 type="text"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
//                 placeholder="admin@teknowxa.com"
//                 required
//               />
//             </div>
//           </div>
//
//           <div className="mb-6">
//             <label className="block text-sm text-slate-400 mb-1">Password</label>
//             <div className="relative">
//               <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
//               <input
//                 type={showPassword ? 'text' : 'password'}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full pl-10 pr-12 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
//                 placeholder="••••••••"
//                 required
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
//               >
//                 {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//               </button>
//             </div>
//           </div>
//
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50"
//           >
//             {loading ? 'Signing in...' : 'Sign In'}
//           </button>
//
//           <div className="mt-4 text-center text-xs text-slate-500">
//             Demo: admin@teknowxa.com / any password
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }






//
// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { useToast } from '../contexts/ToastContext';
// import { Shield, Mail, Lock, Eye, EyeOff } from 'lucide-react';
//
// export default function Login() {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const { login } = useAuth();
//   const { showToast } = useToast();
//   const navigate = useNavigate();
//
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//
//     // ✅ DIRECT MOCK LOGIN - NO BACKEND CALL
//     // Koi bhi username/password daalo, login ho jayega
//     if (username && password) {
//       // Mock user data
//       const mockUser = {
//         id: '123e4567-e89b-12d3-a456-426614174000',
//         username: username,
//         email: username.includes('@') ? username : `${username}@teknowxa.com`,
//         firstName: username.split('@')[0] || 'Demo',
//         lastName: 'User',
//         roles: ['ROLE_ADMIN', 'ROLE_VIEWER'],
//         permissions: ['*']
//       };
//
//       // Save to localStorage
//       localStorage.setItem('token', 'mock-jwt-token-' + Date.now());
//       localStorage.setItem('user', JSON.stringify(mockUser));
//
//       showToast('Login successful!', 'success');
//
//       // Small delay for toast to show
//       setTimeout(() => {
//         navigate('/dashboard');
//       }, 500);
//
//       setLoading(false);
//       return;
//     }
//
//     showToast('Please enter username and password', 'error');
//     setLoading(false);
//   };
//
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
//       <div className="w-full max-w-md">
//         <div className="text-center mb-8">
//           <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
//             <Shield className="w-8 h-8 text-white" />
//           </div>
//           <h1 className="text-2xl font-bold text-white">Teknowxa Audit</h1>
//           <p className="text-slate-400 mt-1">Enterprise Audit Platform</p>
//         </div>
//
//         <form onSubmit={handleSubmit} className="bg-slate-800/40 backdrop-blur-sm rounded-xl border border-slate-700 p-6">
//           <div className="mb-4">
//             <label className="block text-sm text-slate-400 mb-1">Username or Email</label>
//             <div className="relative">
//               <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
//               <input
//                 type="text"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
//                 placeholder="Enter any username"
//                 required
//               />
//             </div>
//           </div>
//
//           <div className="mb-6">
//             <label className="block text-sm text-slate-400 mb-1">Password</label>
//             <div className="relative">
//               <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
//               <input
//                 type={showPassword ? 'text' : 'password'}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full pl-10 pr-12 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
//                 placeholder="Enter any password"
//                 required
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
//               >
//                 {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//               </button>
//             </div>
//           </div>
//
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50"
//           >
//             {loading ? 'Signing in...' : 'Sign In'}
//           </button>
//
//           <div className="mt-4 text-center text-xs text-slate-500">
//             Any username/password works (Mock Login)
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }



// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { useToast } from '../contexts/ToastContext';
// import { Shield, Mail, Lock, Eye, EyeOff } from 'lucide-react';
//
// export default function Login() {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const { login } = useAuth();
//   const { showToast } = useToast();
//   const navigate = useNavigate();
//
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await login(username, password);
//       showToast('Login successful!', 'success');
//       navigate('/dashboard');
//     } catch (error: any) {
//       showToast(error.response?.data?.message || 'Invalid credentials', 'error');
//     } finally {
//       setLoading(false);
//     }
//   };
//
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
//       <div className="w-full max-w-md">
//         <div className="text-center mb-8">
//           <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
//             <Shield className="w-8 h-8 text-white" />
//           </div>
//           <h1 className="text-2xl font-bold text-white">Teknowxa Audit</h1>
//           <p className="text-slate-400 mt-1">Enterprise Audit Platform</p>
//         </div>
//
//         <form onSubmit={handleSubmit} className="bg-slate-800/40 backdrop-blur-sm rounded-xl border border-slate-700 p-6">
//           <div className="mb-4">
//             <label className="block text-sm text-slate-400 mb-1">Username or Email</label>
//             <div className="relative">
//               <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
//               <input
//                 type="text"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
//                 placeholder="admin@teknowxa.com"
//                 required
//               />
//             </div>
//           </div>
//
//           <div className="mb-6">
//             <label className="block text-sm text-slate-400 mb-1">Password</label>
//             <div className="relative">
//               <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
//               <input
//                 type={showPassword ? 'text' : 'password'}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full pl-10 pr-12 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
//                 placeholder="••••••••"
//                 required
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
//               >
//                 {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//               </button>
//             </div>
//           </div>
//
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50"
//           >
//             {loading ? 'Signing in...' : 'Sign In'}
//           </button>
//
//           <div className="mt-4 text-center text-xs text-slate-500">
//             Demo credentials: admin / Admin@123
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }