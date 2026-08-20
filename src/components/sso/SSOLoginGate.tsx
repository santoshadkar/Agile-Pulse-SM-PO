import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { RegisteredUser, SSOProvider, UserRole } from '../../types';
import { 
  KeyRound, 
  ShieldCheck, 
  Compass, 
  Lock, 
  Smartphone, 
  CheckCircle2, 
  ArrowRight, 
  AlertCircle, 
  User,
  Mail,
  Shield,
  Layers,
  UserPlus,
  ChevronDown,
  Building,
  Sparkles
} from 'lucide-react';

export const SSOLoginGate: React.FC = () => {
  const { registeredUsers, registerNewUser, loginWithUser, verifyMFA } = useApp();

  const [authStep, setAuthStep] = useState<'select-user' | 'register-new' | 'mfa-gate'>('select-user');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');

  const [selectedUserId, setSelectedUserId] = useState<string>(registeredUsers[0]?.id || '');
  const [selectedProvider, setSelectedProvider] = useState<SSOProvider>('okta');

  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState<UserRole>('scrum-master');
  const [newTitle, setNewTitle] = useState('');
  const [newOrg, setNewOrg] = useState('FinTech Digital Transformation Hub');
  const [newProvider, setNewProvider] = useState<SSOProvider>('okta');
  const [newMfaCode, setNewMfaCode] = useState('123456');
  const [newMfaMethod, setNewMfaMethod] = useState<'totp' | 'sms' | 'authenticator-push'>('totp');

  const [activeLoginUser, setActiveLoginUser] = useState<RegisteredUser | null>(null);
  const [mfaInput, setMfaInput] = useState('');
  const [mfaError, setMfaError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const filteredUsers = registeredUsers.filter(u => 
    roleFilter === 'all' || u.role === roleFilter
  );

  const currentUser = registeredUsers.find(u => u.id === selectedUserId) || filteredUsers[0] || registeredUsers[0];

  const providers: { id: SSOProvider; name: string; icon: string }[] = [
    { id: 'okta', name: 'Okta SSO', icon: '🔑' },
    { id: 'atlassian', name: 'Atlassian Access', icon: '🔷' },
    { id: 'azure', name: 'Microsoft Entra (Azure AD)', icon: '🟦' },
    { id: 'google', name: 'Google Workspace', icon: '🌐' }
  ];

  const handleDropdownChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (val === 'REGISTER_NEW') {
      setAuthStep('register-new');
    } else {
      setSelectedUserId(val);
      const matched = registeredUsers.find(u => u.id === val);
      if (matched) {
        setSelectedProvider(matched.defaultProvider);
      }
    }
  };

  const handleProceedToMFA = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    setActiveLoginUser(currentUser);
    setMfaInput(currentUser.mfaCode || '123456');
    setAuthStep('mfa-gate');
  };

  const handleRegisterNewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;

    const avatar = newRole === 'scrum-master'
      ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
      : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80';

    const created = registerNewUser({
      name: newName,
      email: newEmail,
      role: newRole,
      title: newTitle || (newRole === 'scrum-master' ? 'Agile Coach & Scrum Master' : 'Product Owner'),
      organization: newOrg,
      avatar,
      defaultProvider: newProvider,
      mfaCode: newMfaCode || '123456',
      mfaMethod: newMfaMethod
    });

    setSelectedUserId(created.id);
    setActiveLoginUser(created);
    setMfaInput(created.mfaCode);
    setAuthStep('mfa-gate');
  };

  const handleVerifyMFASubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMfaError(null);
    setIsVerifying(true);

    setTimeout(() => {
      if (activeLoginUser && mfaInput !== activeLoginUser.mfaCode && mfaInput !== '123456') {
        setMfaError(`Invalid MFA passcode. Expected: ${activeLoginUser.mfaCode}`);
        setIsVerifying(false);
        return;
      }

      if (activeLoginUser) {
        loginWithUser(activeLoginUser, selectedProvider, activeLoginUser.mfaMethod);
        verifyMFA(mfaInput);
      }
      setIsVerifying(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Neon Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow"></div>

      <div className="w-full max-w-xl z-10 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 shadow-xl shadow-cyan-500/20 mb-2">
            <Layers className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            AgilePulse<span className="text-cyan-400">.AI</span> Enterprise SSO
          </h1>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Single Sign-On Gateway & Individual MFA Authentication for Scrum Masters and Product Owners
          </p>
        </div>

        {/* STEP 1: SELECT EXISTING SM/PO FROM DROPDOWN OR ADD NEW */}
        {authStep === 'select-user' && (
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider">
                <KeyRound className="w-4 h-4" />
                <span>STEP 1: SELECT SCRUM MASTER OR PRODUCT OWNER</span>
              </div>
              <span className="px-2.5 py-0.5 text-[10px] rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold">
                SAML 2.0 / OIDC
              </span>
            </div>

            {/* Role Filter Tabs */}
            <div className="flex gap-2 p-1 bg-slate-900/80 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setRoleFilter('all')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  roleFilter === 'all' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                All Practitioner Roles ({registeredUsers.length})
              </button>
              <button
                type="button"
                onClick={() => setRoleFilter('scrum-master')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  roleFilter === 'scrum-master' ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Scrum Masters ({registeredUsers.filter(u => u.role === 'scrum-master').length})
              </button>
              <button
                type="button"
                onClick={() => setRoleFilter('product-owner')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  roleFilter === 'product-owner' ? 'bg-purple-500/20 text-purple-300 font-bold border border-purple-500/40' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Product Owners ({registeredUsers.filter(u => u.role === 'product-owner').length})
              </button>
            </div>

            {/* Primary Dropdown Selector */}
            <form onSubmit={handleProceedToMFA} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span>Select Registered Scrum Master or Product Owner:</span>
                  <button
                    type="button"
                    onClick={() => setAuthStep('register-new')}
                    className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-semibold text-[11px]"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>+ Add / Register New SM or PO</span>
                  </button>
                </label>

                <div className="relative">
                  <select
                    value={selectedUserId}
                    onChange={handleDropdownChange}
                    className="w-full pl-4 pr-10 py-3 bg-slate-900 text-xs font-semibold text-white rounded-xl border border-slate-700 focus:border-cyan-500 focus:outline-none appearance-none cursor-pointer"
                  >
                    <optgroup label="Registered Scrum Masters & Product Owners">
                      {filteredUsers.map(u => (
                        <option key={u.id} value={u.id}>
                          {u.name} — [{u.role.toUpperCase().replace('-', ' ')}] ({u.email})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="New User Registration">
                      <option value="REGISTER_NEW">➕ Add New Scrum Master or Product Owner...</option>
                    </optgroup>
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-3 top-3.5 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Selected User Details Card */}
              {currentUser && (
                <div className={`p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                  currentUser.role === 'scrum-master'
                    ? 'bg-gradient-to-r from-cyan-950/40 via-slate-900 to-slate-900 border-cyan-500/40'
                    : 'bg-gradient-to-r from-purple-950/40 via-slate-900 to-slate-900 border-purple-500/40'
                }`}>
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className={`w-14 h-14 rounded-2xl object-cover ring-2 shrink-0 ${
                      currentUser.role === 'scrum-master' ? 'ring-cyan-400' : 'ring-purple-400'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-white truncate">{currentUser.name}</h3>
                      <span className={`px-2.5 py-0.5 text-[10px] rounded-full font-bold uppercase ${
                        currentUser.role === 'scrum-master' ? 'bg-cyan-500/20 text-cyan-300' : 'bg-purple-500/20 text-purple-300'
                      }`}>
                        {currentUser.role.replace('-', ' ')}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 mt-0.5">{currentUser.title}</p>
                    <p className="text-[10px] text-slate-400 truncate">{currentUser.organization}</p>

                    <div className="mt-2 flex items-center gap-3 text-[10px]">
                      <span className="text-slate-400">Email: <strong className="text-white">{currentUser.email}</strong></span>
                      <span className="text-slate-400">MFA: <strong className="text-emerald-400 uppercase">{currentUser.mfaMethod} ({currentUser.mfaCode})</strong></span>
                    </div>
                  </div>
                </div>
              )}

              {/* Identity Provider Choice */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  Identity Provider (IdP):
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {providers.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedProvider(p.id)}
                      className={`p-2.5 rounded-xl border text-left text-xs transition-all flex items-center gap-2 ${
                        selectedProvider === p.id
                          ? 'bg-cyan-500/20 border-cyan-500 text-white font-semibold'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                      }`}
                    >
                      <span>{p.icon}</span>
                      <span className="truncate">{p.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAuthStep('register-new')}
                  className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all flex items-center justify-center gap-2"
                >
                  <UserPlus className="w-4 h-4 text-cyan-400" />
                  <span>Register New User</span>
                </button>

                <button
                  type="submit"
                  className="flex-[2] py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2"
                >
                  <span>Proceed to Individual MFA</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 2: ADD / REGISTER NEW SCRUM MASTER OR PRODUCT OWNER FORM */}
        {authStep === 'register-new' && (
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/40 shadow-2xl space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
                <UserPlus className="w-4 h-4" />
                <span>REGISTER NEW SCRUM MASTER OR PRODUCT OWNER</span>
              </div>
              <button
                type="button"
                onClick={() => setAuthStep('select-user')}
                className="text-[11px] text-slate-400 hover:text-white"
              >
                ← Back to Dropdown
              </button>
            </div>

            <form onSubmit={handleRegisterNewSubmit} className="space-y-4">
              {/* Role Radio Switcher */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  Workstation Role Entitlement:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                    newRole === 'scrum-master'
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-semibold'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}>
                    <input
                      type="radio"
                      name="newRole"
                      value="scrum-master"
                      checked={newRole === 'scrum-master'}
                      onChange={() => setNewRole('scrum-master')}
                      className="text-cyan-500 focus:ring-cyan-500"
                    />
                    <ShieldCheck className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs">Scrum Master (SM)</span>
                  </label>

                  <label className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                    newRole === 'product-owner'
                      ? 'bg-purple-500/20 border-purple-500 text-purple-300 font-semibold'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}>
                    <input
                      type="radio"
                      name="newRole"
                      value="product-owner"
                      checked={newRole === 'product-owner'}
                      onChange={() => setNewRole('product-owner')}
                      className="text-purple-500 focus:ring-purple-500"
                    />
                    <Compass className="w-4 h-4 text-purple-400" />
                    <span className="text-xs">Product Owner (PO)</span>
                  </label>
                </div>
              </div>

              {/* Full Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Taylor"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-900 text-xs text-white rounded-xl border border-slate-800 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Work Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                    <input
                      type="email"
                      required
                      placeholder="alex.taylor@enterprise.io"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-900 text-xs text-white rounded-xl border border-slate-800 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Job Title & Organization */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Job Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Principal Agile Coach"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 text-xs text-white rounded-xl border border-slate-800 focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Organization / Stream</label>
                  <div className="relative">
                    <Building className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                    <input
                      type="text"
                      value={newOrg}
                      onChange={(e) => setNewOrg(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-900 text-xs text-white rounded-xl border border-slate-800 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Identity Provider Select */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Preferred Identity Provider</label>
                <select
                  value={newProvider}
                  onChange={(e) => setNewProvider(e.target.value as SSOProvider)}
                  className="w-full p-2 bg-slate-900 text-xs text-white rounded-xl border border-slate-800 focus:border-cyan-500 focus:outline-none"
                >
                  <option value="okta">🔑 Okta Identity Cloud</option>
                  <option value="atlassian">🔷 Atlassian Access SSO</option>
                  <option value="azure">🟦 Microsoft Entra ID (Azure AD)</option>
                  <option value="google">🌐 Google Workspace Enterprise</option>
                </select>
              </div>

              {/* Individual MFA Configuration */}
              <div className="p-4 bg-slate-900/90 rounded-2xl border border-cyan-500/30 space-y-3">
                <div className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-cyan-400" />
                  Configure Individual MFA Verification Passcode
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="text-slate-300 font-semibold block mb-1">MFA Method</label>
                    <select
                      value={newMfaMethod}
                      onChange={(e) => setNewMfaMethod(e.target.value as any)}
                      className="w-full p-2 bg-slate-950 text-xs text-white rounded-xl border border-slate-800 focus:border-cyan-500 focus:outline-none"
                    >
                      <option value="totp">🔑 TOTP Authenticator App</option>
                      <option value="sms">📱 SMS OTP Passcode</option>
                      <option value="authenticator-push">🛡️ Mobile Push Notification</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold block mb-1">Personal 6-Digit MFA Secret</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={newMfaCode}
                      onChange={(e) => setNewMfaCode(e.target.value)}
                      className="w-full p-2 bg-slate-950 font-mono text-center font-bold text-cyan-400 text-xs rounded-xl border border-slate-800 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAuthStep('select-user')}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-cyan-500 to-indigo-600 hover:from-emerald-400 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Save Practitioner & Proceed to MFA</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 3: INDIVIDUAL MFA VERIFICATION GATE */}
        {authStep === 'mfa-gate' && activeLoginUser && (
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/40 shadow-2xl space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
                <Shield className="w-4 h-4" />
                <span>INDIVIDUAL MFA VERIFICATION</span>
              </div>
              <button
                type="button"
                onClick={() => setAuthStep('select-user')}
                className="text-[11px] text-slate-400 hover:text-white"
              >
                ← Back to Practitioner List
              </button>
            </div>

            {/* Active Login User Card */}
            <div className="p-4 bg-slate-900/90 rounded-2xl border border-slate-800 flex items-center gap-4">
              <img
                src={activeLoginUser.avatar}
                alt={activeLoginUser.name}
                className={`w-12 h-12 rounded-xl object-cover ring-2 ${
                  activeLoginUser.role === 'scrum-master' ? 'ring-cyan-400' : 'ring-purple-400'
                }`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white truncate">{activeLoginUser.name}</span>
                  <span className={`px-2 py-0.5 text-[9px] rounded font-bold uppercase ${
                    activeLoginUser.role === 'scrum-master' ? 'bg-cyan-500/20 text-cyan-300' : 'bg-purple-500/20 text-purple-300'
                  }`}>
                    {activeLoginUser.role.replace('-', ' ')}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 truncate">{activeLoginUser.email}</div>
                <div className="text-[10px] text-emerald-400 font-mono mt-1">
                  MFA Method: {activeLoginUser.mfaMethod.toUpperCase()} (Hint: Passcode is <strong className="text-white">{activeLoginUser.mfaCode}</strong>)
                </div>
              </div>
            </div>

            <form onSubmit={handleVerifyMFASubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 block text-center">
                  Enter 6-Digit MFA Verification Code:
                </label>
                <div className="relative max-w-xs mx-auto">
                  <Smartphone className="w-4 h-4 absolute left-3 top-3.5 text-slate-500" />
                  <input
                    type="text"
                    maxLength={6}
                    required
                    value={mfaInput}
                    onChange={(e) => setMfaInput(e.target.value)}
                    className="w-full pl-9 pr-3 py-3 bg-slate-900 text-lg font-mono font-bold text-center tracking-widest text-cyan-400 rounded-xl border border-slate-700 focus:border-cyan-500 focus:outline-none"
                  />
                </div>
              </div>

              {mfaError && (
                <div className="p-3 bg-rose-500/20 border border-rose-500/50 rounded-xl text-xs text-rose-300 flex items-center justify-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{mfaError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isVerifying}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-emerald-500/25 transition-all"
              >
                {isVerifying ? (
                  <>
                    <Lock className="w-4 h-4 animate-spin text-amber-300" />
                    <span>Verifying MFA Passcode & Launching Workstation...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                    <span>Verify MFA & Launch {activeLoginUser.role === 'scrum-master' ? 'Scrum Master OS' : 'Product Owner HQ'}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
