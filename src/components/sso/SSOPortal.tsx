import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { SSOProvider } from '../../types';
import { 
  KeyRound, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Copy, 
  Check, 
  Terminal, 
  FileCode, 
  UserCheck, 
  Zap,
  Globe,
  LogOut
} from 'lucide-react';

export const SSOPortal: React.FC = () => {
  const { session, loginWithUser, logout } = useApp();
  const [copiedToken, setCopiedToken] = useState(false);
  const [copiedSaml, setCopiedSaml] = useState(false);
  const [selectedIdP, setSelectedIdP] = useState<SSOProvider>(session.provider);

  const providers: { id: SSOProvider; name: string; icon: string; desc: string; protocol: string }[] = [
    { id: 'okta', name: 'Okta Identity Cloud', icon: '🔑', desc: 'Enterprise SAML 2.0 / OAuth 2.0 OIDC', protocol: 'OIDC / SAML 2.0' },
    { id: 'atlassian', name: 'Atlassian Access SSO', icon: '🔷', desc: 'Native Jira & Confluence SSO Integration', protocol: 'SAML 2.0' },
    { id: 'azure', name: 'Microsoft Entra ID (Azure AD)', icon: '🟦', desc: 'Azure Active Directory OAuth 2.0 Token', protocol: 'OAuth 2.0 + OpenID' },
    { id: 'google', name: 'Google Workspace Enterprise', icon: '🌐', desc: 'Google Cloud Identity Single Sign-On', protocol: 'OIDC' },
    { id: 'custom-saml', name: 'Custom SAML 2.0 IdP', icon: '🛡️', desc: 'Corporate Shibboleth / PingIdentity / ADFS', protocol: 'SAML 2.0 Assertion' }
  ];

  const handleSwitchIdP = (provider: SSOProvider) => {
    setSelectedIdP(provider);
    loginWithUser({
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      role: session.user.role,
      title: session.user.title,
      organization: session.user.organization,
      avatar: session.user.avatar,
      defaultProvider: provider,
      mfaCode: '123456',
      mfaMethod: session.mfaMethod || 'totp'
    }, provider, session.mfaMethod);
  };

  const copyToClipboard = (text: string, type: 'token' | 'saml') => {
    navigator.clipboard.writeText(text);
    if (type === 'token') {
      setCopiedToken(true);
      setTimeout(() => setCopiedToken(false), 2000);
    } else {
      setCopiedSaml(true);
      setTimeout(() => setCopiedSaml(false), 2000);
    }
  };

  const samlXmlString = `<?xml version="1.0" encoding="UTF-8"?>
<saml2p:Response xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol" ID="_${session.user.id}" IssueInstant="${session.samlAssertion.authnInstant}">
  <saml2:Issuer xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">${session.samlAssertion.issuer}</saml2:Issuer>
  <saml2p:Status><saml2p:StatusCode Value="urn:oasis:names:tc:SAML:2.0:status:Success"/></saml2p:Status>
  <saml2:Assertion xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion" ID="${session.samlAssertion.sessionIndex}">
    <saml2:Subject>
      <saml2:NameID Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress">${session.user.email}</saml2:NameID>
    </saml2:Subject>
    <saml2:AttributeStatement>
      <saml2:Attribute Name="User.Role"><saml2:AttributeValue>${session.user.role}</saml2:AttributeValue></saml2:Attribute>
      <saml2:Attribute Name="User.Organization"><saml2:AttributeValue>${session.user.organization}</saml2:AttributeValue></saml2:Attribute>
      <saml2:Attribute Name="Jira.Access"><saml2:AttributeValue>FullAdmin</saml2:AttributeValue></saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>`;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-950">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
              <KeyRound className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">Enterprise Single Sign-On (SSO) & Security Hub</h2>
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  MFA VERIFIED
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Detailed SAML 2.0 Assertions, OAuth 2.0 Tokens & Role-Based Identity
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-900/80 p-2 px-3 rounded-xl border border-slate-800 text-xs">
              <UserCheck className="w-4 h-4 text-emerald-400" />
              <div>
                <span className="text-slate-400">Authenticated Key: </span>
                <span className="font-bold text-white">{session.user.name} ({session.user.email})</span>
              </div>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-semibold border border-rose-500/40 transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout SSO</span>
            </button>
          </div>
        </div>
      </div>

      {/* Identity Provider Switcher & Active Session Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* IdP Selection */}
        <div className="lg:col-span-1 glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Globe className="w-4 h-4 text-cyan-400" />
              Supported Identity Providers
            </h3>
            <span className="text-[10px] text-slate-400">Click to switch IdP</span>
          </div>

          <div className="space-y-2">
            {providers.map((p) => {
              const isSelected = selectedIdP === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => handleSwitchIdP(p.id)}
                  className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-white shadow-lg shadow-emerald-500/10'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }`}
                >
                  <span className="text-xl">{p.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-semibold text-white truncate">{p.name}</div>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                    </div>
                    <div className="text-[11px] text-slate-400">{p.desc}</div>
                    <div className="mt-1 text-[10px] font-mono text-emerald-400/80">{p.protocol}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* User Session Token Details */}
        <div className="lg:col-span-2 glass-card p-5 rounded-2xl border border-slate-800 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Decoded Active Session Attributes & Claims
            </h3>
            <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> 256-Bit Encrypted Token
            </span>
          </div>

          {/* User Info Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-xs">
            <div>
              <span className="text-slate-500 block text-[10px]">User Name</span>
              <span className="font-semibold text-white">{session.user.name}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Portal Role Key</span>
              <span className="font-semibold text-cyan-400 capitalize">{session.user.role.replace('-', ' ')}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">MFA Method</span>
              <span className="font-semibold text-emerald-400 uppercase">{session.mfaMethod || 'TOTP'}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Session Expires</span>
              <span className="font-semibold text-emerald-400">{new Date(session.expiresAt).toLocaleTimeString()}</span>
            </div>
          </div>

          {/* OAuth Token Inspector */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                OAuth 2.0 Bearer JWT Token
              </span>
              <button
                onClick={() => copyToClipboard(session.token, 'token')}
                className="flex items-center gap-1 text-[11px] text-cyan-400 hover:text-cyan-300"
              >
                {copiedToken ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copiedToken ? 'Copied Token' : 'Copy JWT'}</span>
              </button>
            </div>
            <div className="p-3 bg-slate-950 font-mono text-[11px] text-cyan-300 rounded-xl border border-slate-800 break-all overflow-x-auto max-h-24">
              {session.token}
            </div>
          </div>

          {/* SAML Assertion Inspector */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <FileCode className="w-3.5 h-3.5 text-purple-400" />
                SAML 2.0 Response XML Assertion
              </span>
              <button
                onClick={() => copyToClipboard(samlXmlString, 'saml')}
                className="flex items-center gap-1 text-[11px] text-purple-400 hover:text-purple-300"
              >
                {copiedSaml ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copiedSaml ? 'Copied SAML' : 'Copy XML'}</span>
              </button>
            </div>
            <pre className="p-3 bg-slate-950 font-mono text-[10px] text-slate-300 rounded-xl border border-slate-800 overflow-x-auto max-h-36">
              {samlXmlString}
            </pre>
          </div>
        </div>
      </div>

      {/* Role-Based Access Control (RBAC) Matrix */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Lock className="w-4 h-4 text-cyan-400" />
            Role-Based Access Control (RBAC) Entitlements
          </h3>
          <span className="text-xs text-emerald-400 font-semibold uppercase">
            Active Entitlement: {session.user.role}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 font-semibold border-b border-slate-800">
              <tr>
                <th className="p-3">Portal Feature Module</th>
                <th className="p-3">Scrum Master Entitlement</th>
                <th className="p-3">Product Owner Entitlement</th>
                <th className="p-3">Security Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              <tr>
                <td className="p-3 font-semibold text-white">Retrospective & Impediment AI Tools</td>
                <td className="p-3 text-cyan-400 font-semibold">Full Access (Owner)</td>
                <td className="p-3 text-slate-400">Read & Comment</td>
                <td className="p-3"><span className="px-2 py-0.5 text-[10px] rounded bg-emerald-500/10 text-emerald-400">Granted</span></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">User Story & Gherkin Generator</td>
                <td className="p-3 text-slate-400">Read & Review</td>
                <td className="p-3 text-purple-400 font-semibold">Full Access (Owner)</td>
                <td className="p-3"><span className="px-2 py-0.5 text-[10px] rounded bg-emerald-500/10 text-emerald-400">Granted</span></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">WSJF / RICE Prioritization Matrix</td>
                <td className="p-3 text-slate-400">View Metrics</td>
                <td className="p-3 text-purple-400 font-semibold">Full Access (Owner)</td>
                <td className="p-3"><span className="px-2 py-0.5 text-[10px] rounded bg-emerald-500/10 text-emerald-400">Granted</span></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Jira Cloud & Data Center API Sync</td>
                <td className="p-3 text-cyan-400 font-semibold">Full Admin Sync</td>
                <td className="p-3 text-purple-400 font-semibold">Full Admin Sync</td>
                <td className="p-3"><span className="px-2 py-0.5 text-[10px] rounded bg-cyan-500/10 text-cyan-400">Admin Only</span></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Framework Self-Assessments</td>
                <td className="p-3 text-cyan-400 font-semibold">Self-Assess & Track</td>
                <td className="p-3 text-purple-400 font-semibold">Self-Assess & Track</td>
                <td className="p-3"><span className="px-2 py-0.5 text-[10px] rounded bg-emerald-500/10 text-emerald-400">Granted</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
