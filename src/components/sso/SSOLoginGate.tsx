import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { SSOProvider, UserRole } from '../../types';
import { PRECONFIGURED_USERS } from '../../data/mockData';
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
  Layers
} from 'lucide-react';

export const SSOLoginGate: React.FC = () => {
  const { loginWithSSO, verifyMFA } = useApp();

  const [authStep, setAuthStep] = useState<'credentials' | 'mfa'>('credentials');
  
  const [selectedProvider, setSelectedProvider] = useState<SSOProvider>('okta');
  const [email, setEmail] = useState<string>('sarah.jenkins@enterprise-agile.io');
  const [name, setName] = useState<string>('Sarah Jenkins');
  const [role, setRole] = useState<UserRole>('scrum-master');
  const [organization, setOrganization] = useState<string>('FinTech Digital Transformation Hub');

  const [mfaCode, setMfaCode] = useState<string>('123456');
  const [mfaMethod, setMfaMethod] = useState<'totp' | 'sms' | 'authenticator-push'>('totp');
  const [mfaError, setMfaError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);

  const providers: { id: SSOProvider; name: string; icon: string; bg: string }[] = [
    { id: 'okta', name: 'Okta SSO', icon: '🔑', bg: 'hover:border-cyan-500' },
    { id: 'atlassian', name: 'Atlassian Access', icon: '🔷', bg: 'hover:border-blue-500' },
    { id: 'azure', name: 'Microsoft Entra (Azure AD)', icon: '🟦', bg: 'hover:border-indigo-500' },
    { id: 'google', name: 'Google Workspace', icon: '🌐', bg: 'hover:border-red-500' }
  ];

  const handleSelectQuickUser = (userKey: string) => {
    const matched = PRECONFIGURED_USERS.find(u => u.key === userKey);
    if (matched) {
      setEmail(matched.email);
      setName(matched.name);
      setRole(matched.role);
      setOrganization(matched.organization);
      setSelectedProvider(matched.defaultProvider);
    }
  };

  const handleProceedToMFA = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    setAuthStep('mfa');
  };

  const handleVerifyMFASubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMfaError(null);
    setIsVerifying(true);

    setTimeout(() => {
      if (mfaCode.length !== 6) {
        setMfaError('Please enter a valid 6-digit MFA passcode (e.g. 123456).');
        setIsVerifying(false);
        return;
      }

      loginWithSSO({
        name,
        email,
        role,
        organization,
        provider: selectedProvider,
        mfaMethod
      });
      verifyMFA(mfaCode);
      setIsVerifying(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Neon Orbs */}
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
            Single Sign-On Gatekeeper & Role-Based Security Gateway for Scrum Masters & Product Owners
          </p>
        </div>

        {/* STEP 1: SSO LOGIN CREDENTIALS & ROLE SELECTOR */}
        {authStep === 'credentials' && (
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
                <KeyRound className="w-4 h-4" />
                <span>STEP 1: SELECT SSO IDENTITY & WORKSTATION ROLE</span>
              </div>
              <span className="px-2.5 py-0.5 text-[10px] rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-semibold">
                SAML 2.0 / OIDC
              </span>
            </div>

            {/* Quick Pre-configured Profiles */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 block">
                Quick One-Click Enterprise Profiles:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectQuickUser('sarah.jenkins@enterprise-agile.io:scrum-master')}
                  className={`p-3 rounded-2xl border text-left flex items-start gap-3 transition-all ${
                    role === 'scrum-master' && email.includes('sarah')
                      ? 'bg-cyan-500/15 border-cyan-500 text-white shadow-lg shadow-cyan-500/10'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800/80'
                  }`}
                >
                  <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Sarah Jenkins</div>
                    <div className="text-[10px] text-cyan-400 font-semibold">Scrum Master Role</div>
                    <div className="text-[10px] text-slate-500">sarah.jenkins@enterprise-agile.io</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectQuickUser('marcus.vance@enterprise-agile.io:product-owner')}
                  className={`p-3 rounded-2xl border text-left flex items-start gap-3 transition-all ${
                    role === 'product-owner' && email.includes('marcus')
                      ? 'bg-purple-500/15 border-purple-500 text-white shadow-lg shadow-purple-500/10'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800/80'
                  }`}
                >
                  <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Marcus Vance</div>
                    <div className="text-[10px] text-purple-400 font-semibold">Product Owner Role</div>
                    <div className="text-[10px] text-slate-500">marcus.vance@enterprise-agile.io</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Custom SSO Identity Form */}
            <form onSubmit={handleProceedToMFA} className="space-y-4">
              {/* Role Radio Group */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  Workstation Role Entitlement:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                    role === 'scrum-master'
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-semibold'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}>
                    <input
                      type="radio"
                      name="role"
                      value="scrum-master"
                      checked={role === 'scrum-master'}
                      onChange={() => setRole('scrum-master')}
                      className="text-cyan-500 focus:ring-cyan-500"
                    />
                    <span className="text-xs">Scrum Master (SM)</span>
                  </label>

                  <label className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                    role === 'product-owner'
                      ? 'bg-purple-500/20 border-purple-500 text-purple-300 font-semibold'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}>
                    <input
                      type="radio"
                      name="role"
                      value="product-owner"
                      checked={role === 'product-owner'}
                      onChange={() => setRole('product-owner')}
                      className="text-purple-500 focus:ring-purple-500"
                    />
                    <span className="text-xs">Product Owner (PO)</span>
                  </label>
                </div>
              </div>

              {/* Name & Email Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-900 text-xs text-white rounded-xl border border-slate-800 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Work Email Identity</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-900 text-xs text-white rounded-xl border border-slate-800 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Identity Provider Choice */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  Select SSO Provider:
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

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 transition-all mt-4"
              >
                <span>Proceed to Multi-Factor Auth (MFA)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* STEP 2: MULTI-FACTOR AUTHENTICATION (MFA) GATE */}
        {authStep === 'mfa' && (
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/40 shadow-2xl space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
                <Shield className="w-4 h-4" />
                <span>STEP 2: MULTI-FACTOR AUTHENTICATION (MFA)</span>
              </div>
              <button
                type="button"
                onClick={() => setAuthStep('credentials')}
                className="text-[11px] text-slate-400 hover:text-white"
              >
                ← Back to SSO Login
              </button>
            </div>

            <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 text-xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Authenticating User:</span>
                <span className="font-bold text-white">{name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Role Key:</span>
                <span className="font-bold text-cyan-400 capitalize">{role.replace('-', ' ')}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">SSO Provider:</span>
                <span className="text-slate-300 font-mono capitalize">{selectedProvider}</span>
              </div>
            </div>

            <form onSubmit={handleVerifyMFASubmit} className="space-y-5">
              {/* MFA Method Switcher */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">
                  Select MFA Verification Method:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setMfaMethod('totp')}
                    className={`p-2.5 rounded-xl border text-xs text-center font-medium transition-all ${
                      mfaMethod === 'totp'
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    🔑 TOTP App
                  </button>

                  <button
                    type="button"
                    onClick={() => setMfaMethod('sms')}
                    className={`p-2.5 rounded-xl border text-xs text-center font-medium transition-all ${
                      mfaMethod === 'sms'
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    📱 SMS OTP
                  </button>

                  <button
                    type="button"
                    onClick={() => setMfaMethod('authenticator-push')}
                    className={`p-2.5 rounded-xl border text-xs text-center font-medium transition-all ${
                      mfaMethod === 'authenticator-push'
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    🛡️ Mobile Push
                  </button>
                </div>
              </div>

              {/* Passcode Input */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 block">
                  Enter 6-Digit Verification Code (Default: <code className="text-cyan-400 font-mono">123456</code>):
                </label>
                <div className="relative">
                  <Smartphone className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                  <input
                    type="text"
                    maxLength={6}
                    required
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-900 text-base font-mono font-bold text-center tracking-widest text-cyan-400 rounded-xl border border-slate-800 focus:border-cyan-500 focus:outline-none"
                  />
                </div>
              </div>

              {mfaError && (
                <div className="p-3 bg-rose-500/20 border border-rose-500/50 rounded-xl text-xs text-rose-300 flex items-center gap-2">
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
                    <span>Verifying MFA Token & Launching Portal...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                    <span>Verify MFA & Enter {role === 'scrum-master' ? 'Scrum Master OS' : 'Product Owner HQ'}</span>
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
