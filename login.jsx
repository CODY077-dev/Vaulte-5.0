// ============ Login / Register ============
const { Avatar, PrimaryBtn, SecondaryBtn, Input, FieldLabel, Modal } = UI;

// Official Vaulte Terms of Service — last updated 25 May 2026
const TERMS_OF_SERVICE = [
  { h: '1. Introduction and Acceptance', body: [
    { p: 'Welcome to Vaulte. These Terms of Service ("Terms") govern your access to and use of the Vaulte mobile application, web dashboard, and all related features and services (collectively, the "Services") provided by Vaulte Ltd, a company incorporated in New Zealand ("Vaulte", "we", "us", "our").' },
    { p: 'By creating an account or using the Services, you confirm that you have read, understood, and agree to be bound by these Terms and our Privacy Policy. If you do not agree, you must not use the Services.' },
    { p: 'These Terms apply globally. Where your local consumer protection laws provide greater rights than these Terms, those laws take precedence.' },
  ] },
  { h: '2. Changes to These Terms', body: [
    { p: 'We may update these Terms at any time. For material changes — including changes to pricing, data use, or user rights — we will:' },
    { ul: [
      'Notify you by email and in-app notification at least 14 days before the change takes effect.',
      'Provide a clear summary of what has changed and why.',
      'Present an in-app acceptance prompt requiring your active agreement before you can continue using the Services.',
    ] },
    { p: 'If you do not accept updated Terms, you may close your account at any time. We will not apply material changes retroactively without your consent.' },
  ] },
  { h: '3. Account Registration and Age Requirements', body: [
    { sh: '3.1 Minimum Age' },
    { p: 'The minimum age to create an account on Vaulte is 13 years. Users under 13 may not create accounts or provide personal information directly. If we become aware that a user under 13 has created an account independently, we will delete it promptly.' },
    { p: 'Users aged 13-17 may use the Services. Certain features and roles (such as club administration) may be restricted to users aged 18 and over.' },
    { sh: '3.2 Email Verification Required' },
    { p: 'All users must verify their email address before accessing the full features of the Services. A verification email is sent automatically upon registration. Unverified accounts have limited access.' },
    { sh: '3.3 Age Gate and Logged Acceptance' },
    { p: 'A date of birth field is required at signup. Users who indicate they are under 13 are blocked from creating an account independently. By entering your date of birth and ticking the confirmation checkbox at signup, you confirm that:' },
    { ul: [
      'You meet the minimum age requirement.',
      'You have read and agree to these Terms and the Privacy Policy.',
      'If creating a child profile, you are the legal parent or guardian of that child.',
    ] },
    { p: 'This confirmation is logged with a timestamp as a record of your acceptance.' },
    { sh: '3.4 Account Accuracy' },
    { p: 'You agree to provide accurate and current information. You are responsible for all activity under your account. Notify us immediately at support@vaulte.app if you suspect unauthorised access.' },
  ] },
  { h: "4. Children's Profiles and Parental Responsibility", body: [
    { p: 'Children under 13 may not create their own accounts. All child profiles for users under 13 must be created and managed by a parent or guardian. These rules comply with:' },
    { ul: [
      'New Zealand Privacy Act 2020',
      "US COPPA — Children's Online Privacy Protection Act (updated, effective April 2026)",
      "UK Children's Code (Age Appropriate Design Code)",
      'GDPR Article 8 — consent for information society services for minors',
      'Australian Privacy Act 1988 (Cth)',
    ] },
    { p: "By creating a child profile, the parent or guardian confirms they are the child's legal parent or guardian, provides verifiable parental consent to the collection and use of the child's information, and accepts full responsibility for the child's participation in the Services." },
    { p: "Parents and guardians may at any time request access to, correction of, or deletion of their child's profile by contacting privacy@vaulte.app." },
  ] },
  { h: '5. Subscriptions and Payments', body: [
    { sh: '5.1 Subscription Plans' },
    { p: "Certain features require a paid subscription. Current plan details and pricing are displayed within the Services. We reserve the right to change pricing with at least 30 days' prior written notice to existing subscribers." },
    { sh: '5.2 Payment Processing via Stripe' },
    { p: "All payment processing is handled by Stripe, Inc. By subscribing, you agree to Stripe's Terms of Service (stripe.com/legal/ssa) and Privacy Policy (stripe.com/privacy). Vaulte does not store your card number, CVV, or other sensitive payment credentials. Vaulte receives only a payment token from Stripe to manage your subscription." },
    { sh: '5.3 Billing and Currency' },
    { p: 'Prices are in New Zealand Dollars (NZD) unless otherwise stated, inclusive of GST where applicable. International users may be subject to local taxes or bank conversion fees.' },
    { sh: '5.4 Cancellation and Refunds' },
    { p: 'You may cancel your subscription at any time through app settings or by contacting support@vaulte.app. Cancellation takes effect at the end of your current billing period. We do not provide refunds for partial periods except in cases of billing error or extended service outage. Statutory consumer rights under applicable local law are not affected.' },
    { sh: '5.5 Failed Payments' },
    { p: 'If payment cannot be collected after reasonable attempts, your account may be downgraded to the free tier.' },
  ] },
  { h: '6. Acceptable Use', body: [
    { p: 'You may use Vaulte solely for lawful sports club and team management purposes. You must not:' },
    { ul: [
      'Use the Services in violation of any applicable law in your jurisdiction.',
      'Upload or share content that is defamatory, offensive, discriminatory, harmful, or illegal.',
      'Attempt to gain unauthorised access to other accounts, systems, or data.',
      'Reverse engineer, copy, or distribute any part of the Services.',
      'Harvest personal data of other users without their consent.',
      'Impersonate any person, club, or organisation.',
      'Send spam or unsolicited bulk messages through the Services.',
      'Upload malicious code or material that could harm the Services or other users.',
    ] },
  ] },
  { h: '7. Content and Intellectual Property', body: [
    { p: 'You retain ownership of content you upload. By uploading, you grant Vaulte a non-exclusive, worldwide, royalty-free licence to store and display your content solely to provide the Services.' },
    { p: 'All software, design, trademarks, and features of Vaulte are the intellectual property of Vaulte Ltd and may not be reproduced without our written consent.' },
  ] },
  { h: '8. Third-Party Integrations', body: [
    { ul: [
      'Stripe — payment processing: stripe.com/legal',
      'Firebase / Google Cloud — authentication, database, storage, notifications: firebase.google.com/terms',
      'Google Maps Platform — location and mapping: cloud.google.com/maps-platform/terms',
    ] },
  ] },
  { h: '9. Data Breach Notification', body: [
    { ul: [
      'Affected users notified by email within 72 hours where feasible.',
      'NZ Privacy Commissioner notified as required under the Privacy Act 2020.',
      'EU/UK supervisory authorities notified within 72 hours as required under GDPR/UK GDPR.',
      'Other applicable regulators notified as required by local law.',
    ] },
  ] },
  { h: '10. Disclaimers', body: [
    { p: 'The Services are provided "as is" and "as available". We make no warranties regarding reliability, uptime, or fitness for a particular purpose.' },
  ] },
  { h: '11. Limitation of Liability', body: [
    { p: "To the maximum extent permitted by applicable law, Vaulte Ltd's total liability to you will not exceed the greater of NZD $100 or the total fees paid by you in the 12 months preceding the claim. This cap does NOT apply to:" },
    { ul: [
      'Breaches involving the personal data of children under 18.',
      'Gross negligence or wilful misconduct by Vaulte.',
      "Death or personal injury caused by Vaulte's negligence.",
      'Fraud or fraudulent misrepresentation.',
      'Any liability that cannot be limited by applicable law.',
    ] },
    { p: 'Users in jurisdictions with mandatory consumer protection laws retain all statutory rights.' },
  ] },
  { h: '12. Indemnification', body: [
    { p: 'You agree to indemnify and hold harmless Vaulte Ltd and its officers, directors, employees, and agents from any claims, losses, damages, or legal fees arising from your use of the Services or your violation of these Terms.' },
  ] },
  { h: '13. Termination', body: [
    { p: 'We may suspend or terminate your account for material violations of these Terms, with notice where reasonably practicable. You may delete your account at any time through app settings or by emailing support@vaulte.app.' },
  ] },
  { h: '14. Dispute Resolution', body: [
    { p: 'We encourage you to contact us first at legal@vaulte.app. We will attempt to resolve disputes informally within 30 days. If unresolved, the parties agree to attempt mediation through the New Zealand Dispute Resolution Centre (nzdrc.co.nz) before pursuing litigation. Nothing in this clause limits your right to seek urgent injunctive relief.' },
  ] },
  { h: '15. Governing Law and Jurisdiction', body: [
    { p: 'These Terms are governed by the laws of New Zealand for NZ-based disputes. For users outside New Zealand:' },
    { ul: [
      'Australian users: Australian Consumer Law applies. Disputes may be brought in Australian courts.',
      'UK users: Mandatory UK consumer protection laws apply. Claims may be brought in UK courts.',
      'EU users: Mandatory EU consumer protection laws apply. Claims may be brought in local courts.',
      'US users: Applicable state and federal consumer protection laws apply.',
    ] },
    { p: 'Local mandatory consumer protection laws that provide greater rights than these Terms take precedence.' },
  ] },
  { h: '16. Contact', body: [
    { p: 'Vaulte Ltd — New Zealand' },
    { p: 'General: support@vaulte.app · Legal: legal@vaulte.app · Privacy: privacy@vaulte.app' },
  ] },
];

function LegalBody({ doc, subtitle, updated }) {
  return (
    <div className="space-y-5 text-[13px] font-medium text-slate-600 leading-relaxed">
      <div>
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{subtitle}</p>
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">{updated}</p>
      </div>
      {doc.map((s, i) => (
        <div key={i} className="space-y-2">
          <h4 className="text-[12px] font-black uppercase tracking-widest text-slate-900">{s.h}</h4>
          {s.body.map((b, j) => {
            if (b.sh) return <p key={j} className="text-[12px] font-black text-slate-700 pt-1">{b.sh}</p>;
            if (b.ul) return (
              <ul key={j} className="space-y-1.5 pl-1">
                {b.ul.map((li, k) => (
                  <li key={k} className="flex gap-2"><span className="text-primary font-black shrink-0">·</span><span>{li}</span></li>
                ))}
              </ul>
            );
            return <p key={j}>{b.p}</p>;
          })}
        </div>
      ))}
    </div>
  );
}

// Official Vaulte Privacy Policy — last updated 25 May 2026
const PRIVACY_POLICY = [
  { h: '1. Introduction', body: [
    { p: 'Vaulte Ltd is committed to protecting your privacy. This Privacy Policy explains what personal information we collect, why we collect it, how we use and protect it, and your rights. It applies globally to all users of the Vaulte mobile application, web dashboard, and related services.' },
    { p: 'This policy complies with:' },
    { ul: [
      'New Zealand Privacy Act 2020',
      'GDPR (EU) and UK GDPR',
      "UK Data Protection Act 2018 and Children's Code",
      'US COPPA (as updated, effective April 2026)',
      'Australian Privacy Act 1988 (Cth) and Australian Privacy Principles',
      'California CCPA / CPRA',
    ] },
  ] },
  { h: '2. Data Controller', body: [
    { p: 'Vaulte Ltd is the data controller for personal information processed through the Services. Contact: privacy@vaulte.app. Standard Contractual Clauses (SCCs) are used for transfers of EU/UK personal data to third countries.' },
  ] },
  { h: '3. Information We Collect', body: [
    { sh: '3.1 Information You Provide' },
    { ul: [
      'Account details: name, email address, phone number, date of birth, profile photo.',
      'Child profiles: name, age, and team details — provided by a parent or guardian only.',
      'Team and club information: club name, sport, team access codes, roles.',
      'Profile details: playing position, emergency contact information.',
      'Payment information: processed by Stripe. We receive only a payment token — never your full card number or CVV.',
      'Communications: messages sent via in-app chat and announcements.',
      'Uploaded content: documents, photos, and files.',
    ] },
    { sh: '3.2 Information Collected Automatically' },
    { ul: [
      'Device data: device type, OS version, app version, device identifiers.',
      'Usage data: features used, screens viewed, session duration.',
      'Location data: approximate location for map features — only with explicit permission.',
      'Push notification tokens: to send notifications to your device.',
      'Log data: IP address, browser type, access timestamps.',
    ] },
    { sh: '3.3 Information from Third Parties' },
    { p: 'If you sign in via Google or another third-party provider, we receive your name, email, and profile photo from that provider.' },
  ] },
  { h: '4. Legal Basis for Processing (GDPR)', body: [
    { ul: [
      'Contract performance — to provide the Services.',
      'Legitimate interests — to operate, secure, and improve the Services.',
      'Legal obligation — to comply with applicable laws.',
      'Consent — for push notifications, marketing, and child profile creation. Consent may be withdrawn at any time.',
    ] },
  ] },
  { h: '5. Email Verification and Age Gate', body: [
    { p: 'All users must verify their email address upon registration before accessing full features. The minimum age to register is 13. A date of birth field is required at signup, and users under 13 are blocked from creating an account. This is enforced at the application level and logged with a timestamp.' },
    { p: "For COPPA purposes, email verification of the parent or guardian's account constitutes the verifiable parental consent mechanism for child profiles of users under 13." },
  ] },
  { h: "6. Children's Privacy (Global)", body: [
    { sh: '6.1 Minimum Age' },
    { p: 'Users under 13 may not create their own accounts. All child profiles for users under 13 are created and managed by verified parents or guardians. We do not collect personal information directly from children under 13.' },
    { sh: '6.2 What We Collect About Children' },
    { p: "Through a parent or guardian's account: the child's name, age, team membership, and activity within the Services (attendance, lineup placement)." },
    { sh: "6.3 How We Use Children's Data" },
    { ul: [
      "To display the child's name within their team to coaches, admins, and other team members.",
      'To manage attendance, lineups, and scheduling.',
      "We do not use children's data for advertising or behavioural profiling.",
      "We do not share children's data with third parties except as strictly necessary to operate the Services.",
    ] },
    { sh: '6.4 COPPA Compliance (US — Children Under 13)' },
    { p: "We comply with COPPA (updated April 2026). Verifiable parental consent is obtained through the parent or guardian's verified email account. We do not allow children under 13 to create accounts, use their data for advertising, retain it longer than necessary, or disclose it for commercial purposes." },
    { p: 'If you believe a child under 13 has provided information without parental consent, contact privacy@vaulte.app immediately.' },
    { sh: '6.5 Parental Rights' },
    { p: "Parents and guardians may request access to, correction of, or deletion of their child's data at any time by contacting privacy@vaulte.app. We will respond within 30 days." },
  ] },
  { h: '7. Payment Processing (Stripe)', body: [
    { p: "All payments are processed by Stripe, Inc. via PCI-DSS Level 1 compliant infrastructure. Vaulte receives only a tokenised reference. Stripe's Privacy Policy applies: stripe.com/privacy. Stripe provides a standard DPA at stripe.com/legal/dpa. Firebase (Google) accepts a DPA as part of their standard terms." },
  ] },
  { h: '8. How We Share Your Information', body: [
    { sh: '8.1 Within the Platform' },
    { p: 'Your name and profile are visible to team members. Child names are visible to coaches and admins of the linked team only.' },
    { sh: '8.2 Service Providers' },
    { ul: [
      'Stripe — payment processing. DPA in place.',
      'Firebase (Google Cloud) — authentication, database, storage, push notifications. DPA via standard terms.',
      'Google Maps Platform — location and mapping.',
    ] },
    { sh: '8.3 No Sale of Data' },
    { p: 'We do not sell, rent, or trade personal information to any third party for commercial or marketing purposes.' },
    { sh: '8.4 Legal and Business Transfers' },
    { p: 'We may disclose information where required by law. In a merger or acquisition, we will notify you before your data is subject to a different privacy policy.' },
  ] },
  { h: '9. International Data Transfers', body: [
    { p: 'Your data may be stored in the United States (Firebase and Stripe). For EU/UK users, transfers are protected by SCCs. For Australian users, transfers comply with the Australian Privacy Principles.' },
  ] },
  { h: '10. Cookies and Tracking', body: [
    { p: 'The mobile app does not use browser cookies. The web dashboard uses session cookies and analytics for login and usage analysis only — not advertising. A cookie consent banner will be implemented when the public web dashboard launches.' },
  ] },
  { h: '11. Data Retention', body: [
    { ul: [
      'Active accounts: retained for the duration of the account.',
      'Deleted accounts: deleted or anonymised within 30 days, except where required by law.',
      'Child profiles: deleted within 30 days of account deletion or explicit request.',
      'Payment records: retained for 7 years for legal compliance.',
      'Encrypted backups: may exist up to 90 days. Encrypted and access-controlled; overwritten in normal rotation. Not actively accessed after a deletion request.',
    ] },
  ] },
  { h: '12. Security', body: [
    { ul: [
      'TLS encryption for all data in transit.',
      'Encryption at rest via Firebase/Google Cloud.',
      'Role-based access controls.',
      'Regular security assessments and monitoring.',
    ] },
  ] },
  { h: '13. Data Breach Notification', body: [
    { ul: [
      'Affected users notified within 72 hours where feasible.',
      'NZ Privacy Commissioner notified as required.',
      'EU/UK supervisory authorities notified within 72 hours as required under GDPR/UK GDPR.',
      'Australian Information Commissioner and other regulators notified as required.',
    ] },
  ] },
  { h: '14. Your Rights', body: [
    { sh: '14.1 All Users (NZ Privacy Act 2020)' },
    { ul: [
      'Right to access and correct personal information.',
      'Right to complain to the Privacy Commissioner: privacy.org.nz',
    ] },
    { sh: '14.2 EU and UK Users (GDPR / UK GDPR)' },
    { ul: [
      'Rights of access, rectification, erasure, restriction, portability, and objection.',
      'Right to withdraw consent at any time.',
      'Right to complain: UK ICO (ico.org.uk) or your EU member state authority.',
    ] },
    { sh: '14.3 California Users (CCPA / CPRA)' },
    { ul: [
      'Right to know, delete, and correct personal information.',
      'Right to opt out of data sale (we do not sell data).',
      '"Do Not Sell or Share" requests: privacy@vaulte.app',
    ] },
    { sh: '14.4 Australian Users' },
    { ul: [
      'Rights under the Australian Privacy Principles.',
      'Right to complain to the OAIC: oaic.gov.au',
    ] },
    { p: 'To exercise any right, contact privacy@vaulte.app. We will respond within 30 days.' },
  ] },
  { h: '15. Changes to This Policy', body: [
    { p: 'For material changes, we will notify you by email and in-app notification at least 14 days before the change takes effect and require active acceptance where required by law.' },
  ] },
  { h: '16. Contact and Regulatory Authorities', body: [
    { p: 'Vaulte Ltd — New Zealand' },
    { p: 'Privacy: privacy@vaulte.app · Support: support@vaulte.app · Legal: legal@vaulte.app' },
    { sh: 'Regulatory contacts' },
    { ul: [
      'NZ Privacy Commissioner: privacy.org.nz',
      'UK ICO: ico.org.uk',
      'EU Data Protection Authorities: edpb.europa.eu',
      'Australian Information Commissioner: oaic.gov.au',
      'US FTC (COPPA): ftc.gov',
    ] },
  ] },
];

function LoginScreen({ onLogin }) {
  const [mode, setMode] = React.useState('signin');
  const [role, setRole] = React.useState('player');
  const [terms, setTerms] = React.useState(false);
  const [showPw, setShowPw] = React.useState(false);
  const [modal, setModal] = React.useState(null);
  const [err, setErr] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [pw, setPw] = React.useState('');
  const [signinRole, setSigninRole] = React.useState('player');
  const taps = React.useRef([]);

  const logoTap = () => {
    const now = Date.now();
    taps.current = [...taps.current.filter(t => now - t < 600), now];
    if (taps.current.length >= 3) { taps.current = []; onLogin('coach'); }
  };

  const roleFromEmail = (e) => {
    const s = e.toLowerCase();
    if (s.includes('coach')) return 'coach';
    if (s.includes('club') || s.includes('admin')) return 'club';
    if (s.includes('member') || s.includes('player')) return 'player';
    if (s.includes('parent') || s.includes('supporter') || s.includes('mum') || s.includes('dad')) return 'supporter';
    return 'player';
  };

  const submit = () => {
    const flash = (m) => { setErr(m); setTimeout(() => setErr(''), 2800); };
    if (mode === 'register') {
      if (!terms) { flash('Please accept the terms to continue'); return; }
      onLogin(role); return;
    }
    // sign in — no auth required; role inferred from the email (coach@… / member@…)
    onLogin(email.trim() ? roleFromEmail(email) : signinRole);
  };

  return (
    <div className="absolute inset-0 bg-white overflow-hidden flex flex-col">
      {/* gradient blobs */}
      <div className="absolute -top-24 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-80 h-80 bg-primary/[0.06] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <Shell.StatusBar />
      <div className="flex-1 overflow-y-auto no-scrollbar px-7 py-10 flex flex-col justify-center">
        <div className="pb-8 flex flex-col items-center">
          <img src="assets/vaulte-lockup.png" alt="Vaulte — Manage. Connect. Elevate." onClick={logoTap}
            className="h-16 w-auto cursor-pointer select-none active:scale-95 transition-transform" draggable="false" />
        </div>

        {/* mode toggle removed */}

        <div className="space-y-4">
          {mode === 'register' && (
            <div>
              <Input icon={Icons.User} placeholder="Full name" defaultValue="" />
            </div>
          )}
          <div>
            <Input icon={Icons.Mail} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          {mode === 'register' && (
            <div>
              <Input icon={Icons.Calendar} placeholder="DD / MM / YYYY" defaultValue="" />
            </div>
          )}
          <div>
            <div className="relative">
              <Input icon={Icons.Lock} type={showPw ? 'text' : 'password'} placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} />
              <button onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                {showPw ? <Icons.EyeOff size={18} /> : <Icons.Eye size={18} />}
              </button>
            </div>
          </div>
          {/* role selector removed */}
          {mode === 'register' && (
            <>
              <div>
                <Input icon={Icons.Lock} type="password" placeholder="Confirm password" defaultValue="" />
              </div>
              <button onClick={() => setTerms(!terms)} className="flex items-start gap-3 text-left pt-1">
                <span className={`w-5 h-5 rounded-md border-2 shrink-0 flex items-center justify-center transition-all ${terms ? 'bg-primary border-primary' : 'border-slate-300'}`}>
                  {terms && <Icons.Check size={13} className="text-white" stroke={3} />}
                </span>
                <span className="text-[11px] font-medium text-slate-500 leading-snug">
                  I agree to the <button onClick={(e) => { e.stopPropagation(); setModal('terms'); }} className="text-primary font-bold underline">Terms of Service</button> and <button onClick={(e) => { e.stopPropagation(); setModal('privacy'); }} className="text-primary font-bold underline">Privacy Policy</button>.
                </span>
              </button>
            </>
          )}

          {err && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest text-center">{err}</p>}
        </div>

        <div className="pt-6 space-y-3">
          <PrimaryBtn onClick={submit}>{mode === 'signin' ? 'Sign In' : 'Create Account'}</PrimaryBtn>
          {mode === 'signin' && (
            <div className="flex items-center justify-center gap-2 text-[11px] pt-4">
              <button onClick={() => setModal('reset')} className="font-bold text-slate-400 hover:text-slate-600 transition-colors">Forgot your password</button>
              <span className="text-slate-300">·</span>
              <button onClick={() => setMode('register')} className="font-black text-primary hover:opacity-70 transition-opacity">or create an account</button>
            </div>
          )}
          {mode === 'register' && (
            <div className="flex items-center justify-center gap-1.5 text-[11px] pt-4">
              <span className="font-medium text-slate-400">Already have an account?</span>
              <button onClick={() => setMode('signin')} className="font-black text-primary hover:opacity-70 transition-opacity">Sign in</button>
            </div>
          )}
          <div className="pt-6 flex flex-col items-center gap-2">
            <span className="text-[8.5px] font-black uppercase tracking-[0.16em] text-slate-300">Skip sign in · demo</span>
            <div className="flex items-center gap-2">
              <button onClick={() => onLogin('coach')} className="px-4 py-2 rounded-full bg-primary text-white text-[9.5px] font-black uppercase italic tracking-[0.14em] active:scale-95 transition-transform">Coach</button>
              <button onClick={() => onLogin('player')} className="px-4 py-2 rounded-full bg-slate-100 text-primary text-[9.5px] font-black uppercase italic tracking-[0.14em] active:scale-95 transition-transform">Member</button>
            </div>
          </div>
        </div>
      </div>

      {modal === 'reset' && (
        <Modal title="Reset Password" onClose={() => setModal(null)}
          footer={<PrimaryBtn onClick={() => setModal(null)}>Send Reset Link</PrimaryBtn>}>
          <p className="text-sm font-medium text-slate-600 mb-5 leading-relaxed">Enter the email linked to your account and we&rsquo;ll send you a secure reset link.</p>
          <FieldLabel>Email</FieldLabel>
          <Input icon={Icons.Mail} type="email" placeholder="you@example.com" />
        </Modal>
      )}
      {(modal === 'terms' || modal === 'privacy') && (
        <Modal title={modal === 'terms' ? 'Terms of Service' : 'Privacy Policy'} onClose={() => setModal(null)}>
          {modal === 'terms' ? (
            <LegalBody doc={TERMS_OF_SERVICE} subtitle="Applies to the Vaulte App, Web Dashboard, and all related Services" updated="Last updated 25 May 2026" />
          ) : (
            <LegalBody doc={PRIVACY_POLICY} subtitle="Applies globally to all users of the Vaulte App and Dashboard" updated="Last updated 25 May 2026" />
          )}
        </Modal>
      )}
    </div>
  );
}

window.LoginScreen = LoginScreen;

// Shared legal-document modal — reused on the login screen and in Profile › Privacy & Security
function LegalDocModal({ doc, onClose }) {
  return (
    <Modal title={doc === 'terms' ? 'Terms of Service' : 'Privacy Policy'} onClose={onClose}>
      {doc === 'terms' ? (
        <LegalBody doc={TERMS_OF_SERVICE} subtitle="Applies to the Vaulte App, Web Dashboard, and all related Services" updated="Last updated 25 May 2026" />
      ) : (
        <LegalBody doc={PRIVACY_POLICY} subtitle="Applies globally to all users of the Vaulte App and Dashboard" updated="Last updated 25 May 2026" />
      )}
    </Modal>
  );
}
window.LegalDocModal = LegalDocModal;
