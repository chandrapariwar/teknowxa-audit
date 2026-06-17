import { useState, useEffect } from 'react';
import { useToast } from '../contexts/ToastContext';
import { User, Bell, Shield, Key, Save, Moon, Sun, Eye, EyeOff, Mail, Lock } from 'lucide-react';

export default function SettingsPage() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);

  const [profile, setProfile] = useState({
    firstName: 'Karnankur',
    lastName: 'User',
    email: 'karnankur037@gmail.com',
    phone: '+91 98765 43210',
    department: 'Engineering'
  });

  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [notifications, setNotifications] = useState({ emailAlerts: true, securityAlerts: true, auditLogs: true });
  const [theme, setTheme] = useState('dark');
  const [loading, setLoading] = useState(false);

  // Load saved theme on component mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setTheme('light');
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#f3f4f6';
    } else {
      setTheme('dark');
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      document.body.style.backgroundColor = '';
    }
  }, []);

  const handleSaveProfile = () => {
    setLoading(true);
    setTimeout(() => {
      showToast('Profile updated!', 'success');
      setLoading(false);
    }, 500);
  };

  const handleChangePassword = () => {
    if (passwords.new !== passwords.confirm) {
      showToast('Passwords do not match!', 'error');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      showToast('Password changed!', 'success');
      setPasswords({ current: '', new: '', confirm: '' });
      setLoading(false);
    }, 500);
  };

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);

    if (newTheme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#f3f4f6';
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      document.body.style.backgroundColor = '';
    }

    showToast(`${newTheme === 'dark' ? 'Dark' : 'Light'} mode activated!`, 'success');
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Sun }
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-2">Settings</h1>
      <p className="text-sm text-slate-400 mb-6">Manage your account preferences</p>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="md:w-64 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition ${
                activeTab === tab.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Profile Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">First Name</label>
                  <input type="text" value={profile.firstName} onChange={(e) => setProfile({...profile, firstName: e.target.value})} className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Last Name</label>
                  <input type="text" value={profile.lastName} onChange={(e) => setProfile({...profile, lastName: e.target.value})} className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input type="email" value={profile.email} className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" disabled />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Phone</label>
                  <input type="tel" value={profile.phone} onChange={(e) => setProfile({...profile, phone: e.target.value})} className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Department</label>
                  <input type="text" value={profile.department} onChange={(e) => setProfile({...profile, department: e.target.value})} className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" />
                </div>
              </div>
              <button onClick={handleSaveProfile} disabled={loading} className="mt-4 flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition">
                <Save className="w-4 h-4" /> Save Changes
              </button>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-6">
                <h2 className="text-lg font-semibold text-white mb-4">Change Password</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Current Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input type={showPassword ? 'text' : 'password'} value={passwords.current} onChange={(e) => setPasswords({...passwords, current: e.target.value})} className="w-full pl-10 pr-10 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" />
                      <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">{showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">New Password</label>
                    <input type="password" value={passwords.new} onChange={(e) => setPasswords({...passwords, new: e.target.value})} className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Confirm Password</label>
                    <input type="password" value={passwords.confirm} onChange={(e) => setPasswords({...passwords, confirm: e.target.value})} className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" />
                  </div>
                  <button onClick={handleChangePassword} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition">
                    <Key className="w-4 h-4" /> Update Password
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Notifications</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div><p className="text-white">Email Alerts</p><p className="text-xs text-slate-400">Receive email notifications</p></div>
                  <button onClick={() => setNotifications({...notifications, emailAlerts: !notifications.emailAlerts})} className={`w-12 h-6 rounded-full transition ${notifications.emailAlerts ? 'bg-blue-600' : 'bg-slate-700'}`}>
                    <div className={`w-5 h-5 rounded-full bg-white transition ${notifications.emailAlerts ? 'translate-x-6' : 'translate-x-0.5'}`} />
                  </button>
                </div>
                <div className="flex justify-between items-center">
                  <div><p className="text-white">Security Alerts</p><p className="text-xs text-slate-400">Get security notifications</p></div>
                  <button onClick={() => setNotifications({...notifications, securityAlerts: !notifications.securityAlerts})} className={`w-12 h-6 rounded-full transition ${notifications.securityAlerts ? 'bg-blue-600' : 'bg-slate-700'}`}>
                    <div className={`w-5 h-5 rounded-full bg-white transition ${notifications.securityAlerts ? 'translate-x-6' : 'translate-x-0.5'}`} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Appearance Tab - FIXED */}
          {activeTab === 'appearance' && (
            <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Theme Settings</h2>
              <p className="text-sm text-slate-400 mb-4">Choose your preferred theme appearance</p>
              <div className="flex gap-3">
                <button
                  onClick={() => handleThemeChange('dark')}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 transition ${
                    theme === 'dark' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <Moon className="w-4 h-4" /> Dark Mode
                </button>
                <button
                  onClick={() => handleThemeChange('light')}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 transition ${
                    theme === 'light' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <Sun className="w-4 h-4" /> Light Mode
                </button>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-slate-700/30">
                <p className="text-xs text-slate-400">Current theme: <span className="text-white font-medium">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span></p>
                <p className="text-xs text-slate-500 mt-1">✓ Theme preference is saved automatically</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}




// import { useState } from 'react';
// import { useToast } from '../contexts/ToastContext';
// import { User, Bell, Shield, Key, Save, Moon, Sun, Eye, EyeOff, Mail, Lock } from 'lucide-react';
//
// export default function Settings() {
//   const { showToast } = useToast();
//   const [activeTab, setActiveTab] = useState('profile');
//   const [showPassword, setShowPassword] = useState(false);
//
//   const [profile, setProfile] = useState({
//     firstName: 'Karnankur',
//     lastName: 'User',
//     email: 'karnankur037@gmail.com',
//     phone: '+91 98765 43210',
//     department: 'Engineering'
//   });
//
//   const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
//   const [notifications, setNotifications] = useState({ emailAlerts: true, securityAlerts: true, auditLogs: true });
//   const [theme, setTheme] = useState('dark');
//   const [loading, setLoading] = useState(false);
//
//   const handleSaveProfile = () => {
//     setLoading(true);
//     setTimeout(() => {
//       showToast('Profile updated!', 'success');
//       setLoading(false);
//     }, 500);
//   };
//
//   const handleChangePassword = () => {
//     if (passwords.new !== passwords.confirm) {
//       showToast('Passwords do not match!', 'error');
//       return;
//     }
//     setLoading(true);
//     setTimeout(() => {
//       showToast('Password changed!', 'success');
//       setPasswords({ current: '', new: '', confirm: '' });
//       setLoading(false);
//     }, 500);
//   };
//
//   const tabs = [
//     { id: 'profile', label: 'Profile', icon: User },
//     { id: 'security', label: 'Security', icon: Shield },
//     { id: 'notifications', label: 'Notifications', icon: Bell },
//     { id: 'appearance', label: 'Appearance', icon: Sun }
//   ];
//
//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold text-white mb-2">Settings</h1>
//       <p className="text-sm text-slate-400 mb-6">Manage your account preferences</p>
//
//       <div className="flex flex-col md:flex-row gap-6">
//         {/* Sidebar */}
//         <div className="md:w-64 space-y-1">
//           {tabs.map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveTab(tab.id)}
//               className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition ${
//                 activeTab === tab.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
//               }`}
//             >
//               <tab.icon className="w-4 h-4" />
//               <span>{tab.label}</span>
//             </button>
//           ))}
//         </div>
//
//         {/* Content */}
//         <div className="flex-1">
//           {/* Profile Tab */}
//           {activeTab === 'profile' && (
//             <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-6">
//               <h2 className="text-lg font-semibold text-white mb-4">Profile Information</h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm text-slate-400 mb-1">First Name</label>
//                   <input type="text" value={profile.firstName} onChange={(e) => setProfile({...profile, firstName: e.target.value})} className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-slate-400 mb-1">Last Name</label>
//                   <input type="text" value={profile.lastName} onChange={(e) => setProfile({...profile, lastName: e.target.value})} className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-slate-400 mb-1">Email</label>
//                   <div className="relative">
//                     <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
//                     <input type="email" value={profile.email} className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" disabled />
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-sm text-slate-400 mb-1">Phone</label>
//                   <input type="tel" value={profile.phone} onChange={(e) => setProfile({...profile, phone: e.target.value})} className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-slate-400 mb-1">Department</label>
//                   <input type="text" value={profile.department} onChange={(e) => setProfile({...profile, department: e.target.value})} className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" />
//                 </div>
//               </div>
//               <button onClick={handleSaveProfile} disabled={loading} className="mt-4 flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition">
//                 <Save className="w-4 h-4" /> Save Changes
//               </button>
//             </div>
//           )}
//
//           {/* Security Tab */}
//           {activeTab === 'security' && (
//             <div className="space-y-6">
//               <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-6">
//                 <h2 className="text-lg font-semibold text-white mb-4">Change Password</h2>
//                 <div className="space-y-4">
//                   <div>
//                     <label className="block text-sm text-slate-400 mb-1">Current Password</label>
//                     <div className="relative">
//                       <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
//                       <input type={showPassword ? 'text' : 'password'} value={passwords.current} onChange={(e) => setPasswords({...passwords, current: e.target.value})} className="w-full pl-10 pr-10 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" />
//                       <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">{showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
//                     </div>
//                   </div>
//                   <div>
//                     <label className="block text-sm text-slate-400 mb-1">New Password</label>
//                     <input type="password" value={passwords.new} onChange={(e) => setPasswords({...passwords, new: e.target.value})} className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" />
//                   </div>
//                   <div>
//                     <label className="block text-sm text-slate-400 mb-1">Confirm Password</label>
//                     <input type="password" value={passwords.confirm} onChange={(e) => setPasswords({...passwords, confirm: e.target.value})} className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white" />
//                   </div>
//                   <button onClick={handleChangePassword} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition">
//                     <Key className="w-4 h-4" /> Update Password
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//
//           {/* Notifications Tab */}
//           {activeTab === 'notifications' && (
//             <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-6">
//               <h2 className="text-lg font-semibold text-white mb-4">Notifications</h2>
//               <div className="space-y-4">
//                 <div className="flex justify-between items-center">
//                   <div><p className="text-white">Email Alerts</p><p className="text-xs text-slate-400">Receive email notifications</p></div>
//                   <button onClick={() => setNotifications({...notifications, emailAlerts: !notifications.emailAlerts})} className={`w-12 h-6 rounded-full transition ${notifications.emailAlerts ? 'bg-blue-600' : 'bg-slate-700'}`}>
//                     <div className={`w-5 h-5 rounded-full bg-white transition ${notifications.emailAlerts ? 'translate-x-6' : 'translate-x-0.5'}`} />
//                   </button>
//                 </div>
//                 <div className="flex justify-between items-center">
//                   <div><p className="text-white">Security Alerts</p><p className="text-xs text-slate-400">Get security notifications</p></div>
//                   <button onClick={() => setNotifications({...notifications, securityAlerts: !notifications.securityAlerts})} className={`w-12 h-6 rounded-full transition ${notifications.securityAlerts ? 'bg-blue-600' : 'bg-slate-700'}`}>
//                     <div className={`w-5 h-5 rounded-full bg-white transition ${notifications.securityAlerts ? 'translate-x-6' : 'translate-x-0.5'}`} />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//
//           {/* Appearance Tab */}
//           {activeTab === 'appearance' && (
//             <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-6">
//               <h2 className="text-lg font-semibold text-white mb-4">Theme</h2>
//               <div className="flex gap-3">
//                 <button onClick={() => setTheme('dark')} className={`px-4 py-2 rounded-lg flex items-center gap-2 ${theme === 'dark' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'}`}><Moon className="w-4 h-4" /> Dark</button>
//                 <button onClick={() => setTheme('light')} className={`px-4 py-2 rounded-lg flex items-center gap-2 ${theme === 'light' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'}`}><Sun className="w-4 h-4" /> Light</button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }