
import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  LayoutDashboard, 
  MapPin, 
  Users, 
  Calendar, 
  FileText, 
  Settings, 
  LogOut,
  Bell,
  Search,
  CheckCircle2,
  Menu,
  Smartphone,
  Server,
  Lock,
  Eye,
  EyeOff,
  Globe
} from 'lucide-react';
import { 
  UserRole, 
  AppState, 
  User, 
  Location, 
  PatrolScan, 
  PatrolSchedule,
  NotificationSettings,
  SmtpConfig
} from './types';
import { 
  INITIAL_USERS, 
  INITIAL_LOCATIONS, 
  INITIAL_SCHEDULES 
} from './constants';
import AdminDashboard from './components/AdminDashboard';
import GuardPortal from './components/GuardPortal';
import ManagerDashboard from './components/ManagerDashboard';
import SettingsView from './components/SettingsView';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('sguard_state_prod');
    if (saved) return JSON.parse(saved);
    return {
      users: INITIAL_USERS,
      locations: INITIAL_LOCATIONS,
      schedules: INITIAL_SCHEDULES,
      scans: [],
      currentUser: null,
      notificationSettings: {
        emailEnabled: true,
        frequency: 'Daily Summary',
        alerts: {
          missedCheckpoints: true,
          guardLateArrival: true,
          incidentReports: true,
          lowBattery: false
        }
      },
      smtpConfig: {
        host: 'smtp.s-guard.com',
        port: 587,
        user: 'notifications@s-guard.com',
        pass: '**********',
        fromEmail: 'noreply@s-guard.com'
      }
    };
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobileMode, setIsMobileMode] = useState(false);

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    localStorage.setItem('sguard_state_prod', JSON.stringify(state));
  }, [state]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const user = state.users.find(u => u.email.toLowerCase() === loginEmail.toLowerCase() && u.password === loginPassword);
    if (user) {
      setState(prev => ({ ...prev, currentUser: user }));
      setIsMobileMode(user.role === UserRole.GUARD);
      setLoginEmail('');
      setLoginPassword('');
      setActiveTab('dashboard');
    } else {
      setLoginError('Authentication failed. Check credentials.');
    }
  };

  const handleLogout = () => {
    setState(prev => ({ ...prev, currentUser: null }));
    setActiveTab('dashboard');
    setIsMobileMode(false);
  };

  const updateScans = (newScan: PatrolScan) => {
    setState(prev => ({
      ...prev,
      scans: [newScan, ...prev.scans]
    }));
  };

  const handleUserUpdate = (user: User) => {
    setState(prev => ({
      ...prev,
      users: prev.users.some(u => u.id === user.id) 
        ? prev.users.map(u => u.id === user.id ? user : u) 
        : [...prev.users, user],
      currentUser: prev.currentUser?.id === user.id ? user : prev.currentUser
    }));
  };

  const handleLocationUpdate = (loc: Location) => {
    setState(prev => ({
      ...prev,
      locations: prev.locations.some(l => l.id === loc.id)
        ? prev.locations.map(l => l.id === loc.id ? loc : l)
        : [...prev.locations, loc]
    }));
  };

  const handleScheduleUpdate = (sch: PatrolSchedule) => {
    setState(prev => ({
      ...prev,
      schedules: prev.schedules.some(s => s.id === sch.id)
        ? prev.schedules.map(s => s.id === sch.id ? sch : s)
        : [...prev.schedules, sch]
    }));
  };

  const handleSmtpUpdate = (config: SmtpConfig) => {
    setState(prev => ({ ...prev, smtpConfig: config }));
  };

  const updateSettings = (settings: NotificationSettings) => {
    setState(prev => ({ ...prev, notificationSettings: settings }));
  };

  if (!state.currentUser) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-8 space-y-8 animate-in zoom-in-95 duration-300">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-[1.5rem] bg-slate-900 text-white mb-6 shadow-xl shadow-slate-900/20">
              <Shield size={40} />
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">S-GUARD LOGIN</h1>
            <p className="text-slate-500 text-xs font-black uppercase tracking-widest mt-2">Operational Access Portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Users size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                <input 
                  type="email" 
                  required 
                  value={loginEmail} 
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-6 py-4 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-slate-900 outline-none transition-all" 
                  placeholder="name@s-guard.com" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  required 
                  value={loginPassword} 
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-12 py-4 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-slate-900 outline-none transition-all" 
                  placeholder="••••••••" 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {loginError && (
              <p className="text-red-500 text-xs font-black uppercase tracking-tight text-center bg-red-50 py-3 rounded-xl border border-red-100 animate-in fade-in slide-in-from-top-2">
                {loginError}
              </p>
            )}

            <button type="submit" className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 uppercase tracking-widest text-xs active:scale-95">
              Secure Login
            </button>
          </form>

          <div className="pt-6 border-t border-slate-100 text-center">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
              Authorized access only. All actions are logged.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    if (activeTab === 'settings') {
      return <SettingsView 
        settings={state.notificationSettings} 
        onSave={updateSettings} 
        currentUser={state.currentUser!} 
        onUserUpdate={handleUserUpdate}
      />;
    }

    switch (state.currentUser?.role) {
      case UserRole.ADMIN:
        return <AdminDashboard 
          state={state} 
          activeTab={activeTab} 
          addUser={handleUserUpdate}
          addLocation={handleLocationUpdate}
          addSchedule={handleScheduleUpdate}
          updateSmtp={handleSmtpUpdate}
        />;
      case UserRole.MANAGER:
        return <ManagerDashboard 
          state={state} 
          activeTab={activeTab} 
          onUserUpdate={handleUserUpdate}
        />;
      case UserRole.GUARD:
        return <GuardPortal state={state} onScan={updateScans} onUserUpdate={handleUserUpdate} />;
      default:
        return <div>Access Denied</div>;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard, roles: [UserRole.ADMIN, UserRole.MANAGER] },
    { id: 'locations', label: 'Sites', icon: MapPin, roles: [UserRole.ADMIN, UserRole.MANAGER] },
    { id: 'users', label: 'Personnel', icon: Users, roles: [UserRole.ADMIN, UserRole.MANAGER] },
    { id: 'schedules', label: 'Rotations', icon: Calendar, roles: [UserRole.ADMIN] },
    { id: 'reports', label: 'Intelligence', icon: FileText, roles: [UserRole.ADMIN, UserRole.MANAGER] },
    { id: 'infrastructure', label: 'Infrastructure', icon: Server, roles: [UserRole.ADMIN] },
    { id: 'settings', label: 'Preferences', icon: Settings, roles: [UserRole.ADMIN, UserRole.MANAGER] },
  ].filter(item => item.roles.includes(state.currentUser!.role));

  return (
    <div className={`min-h-screen ${isMobileMode ? 'max-w-md mx-auto bg-slate-100 shadow-2xl overflow-hidden' : 'bg-slate-50'}`}>
      {!isMobileMode && (
        <aside className={`fixed top-0 left-0 z-40 w-64 h-screen transition-transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 bg-white border-r border-slate-200 shadow-xl shadow-slate-900/5`}>
          <div className="h-full flex flex-col p-6">
            <div className="flex items-center gap-3 mb-10 px-2">
              <div className="p-2 bg-slate-900 rounded-xl text-white shadow-lg">
                <Shield size={24} />
              </div>
              <span className="text-xl font-black text-slate-900 tracking-tight">S-GUARD</span>
            </div>
            <nav className="flex-1 space-y-1">
              {navItems.map((item) => (
                <button key={item.id} onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${activeTab === item.id ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
                  <item.icon size={20} />
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="mt-auto border-t border-slate-100 pt-6">
              <div className="flex items-center gap-3 mb-6 px-2">
                <img src={state.currentUser.avatar} alt="User" className="w-10 h-10 rounded-full border border-slate-200 shadow-sm" />
                <div className="overflow-hidden">
                  <p className="text-sm font-bold text-slate-900 truncate">{state.currentUser.name}</p>
                  <p className="text-[10px] font-black uppercase text-slate-400">{state.currentUser.role}</p>
                </div>
              </div>
              <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold text-red-600 hover:bg-red-50 transition-colors">
                <LogOut size={20} />
                Sign Out
              </button>
            </div>
          </div>
        </aside>
      )}
      <main className={`${!isMobileMode ? 'md:ml-64 p-4 md:p-8' : ''} min-h-screen`}>
        {!isMobileMode && (
          <header className="flex items-center justify-between mb-8">
            <div className="md:hidden">
              <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-600 transition-colors hover:text-slate-900"><Menu size={24} /></button>
            </div>
            <div className="relative flex-1 max-w-md ml-4 md:ml-0">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="text" placeholder="Search facilities or guards..." className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 shadow-sm transition-all" />
            </div>
            <div className="flex items-center gap-6 ml-4">
              <div className="hidden lg:flex items-center gap-2 bg-slate-900 text-[9px] text-white px-4 py-2.5 rounded-full font-black uppercase tracking-widest border border-white/10 shadow-lg">
                <Globe size={14} className="text-blue-400" /> System Online
              </div>
              <button className="relative p-2.5 text-slate-600 hover:bg-white rounded-2xl transition-all shadow-sm border border-slate-200 group flex items-center justify-center">
                <Bell size={22} className="group-hover:rotate-12 transition-transform" />
                <span className="absolute -top-1 -right-1 flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white flex items-center justify-center text-[8px] font-bold text-white">0</span>
                </span>
              </button>
            </div>
          </header>
        )}
        {renderContent()}
      </main>
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-30 md:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}
    </div>
  );
};

export default App;
