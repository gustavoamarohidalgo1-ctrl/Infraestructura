import React, { useState, createContext, useContext, useEffect, useMemo, memo } from 'react';
import { translations } from './translations';
import './App.css';

// Context for Global State & Theme
const AppContext = createContext();
const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within a LocalizationProvider");
  return context;
};

// --- Infrastructure: Centralized Data Service ---
const DATA_SERVICE = {
  menu: {
    signature: [
      { id: 1, name: 'Chicharrón de Autor', price: 14.99, image: '/chicharron-clasico.png', desc: 'Metodología de doble fritura artesanal.', isChefChoice: true, crunch: 80, spice: 20, eco: 2, popular: true },
      { id: 2, name: 'Crujido de Temporada', price: 18.50, image: '/hero.png', desc: 'Edición limitada con balance cítrico estacional.', isSeasonal: true, theme: 'summer', crunch: 90, spice: 40, eco: 3, popular: true },
      { id: 3, name: 'Ahumado de Altura', price: 19.99, image: '/chicharron-clasico.png', desc: 'Maduración controlada en madera de roble.', isSeasonal: true, theme: 'autumn', crunch: 70, spice: 60, eco: 3 },
    ],
    starters: [
      { id: 4, name: 'Tortas de Maíz Ancestral', price: 9.50, image: '/empanadas.png', desc: 'Harina de molienda artesanal.', crunch: 60, spice: 30, eco: 2 },
    ]
  },
  finance: [
    { key: 'grossRevenue', value: '$2.4M', growth: '+14.5%' },
    { key: 'ebitda', value: '$680K', growth: '+9.2%' },
    { key: 'netMargin', value: '28.4%', growth: '+1.5%' },
  ],
  roadmap: [
    { year: '2024', event: 'Expansión Lima Top', desc: 'Consolidación en Miraflores/San Isidro.' },
    { year: '2025', event: 'Escalamiento Regional', desc: 'Apertura en Cusco y Arequipa.' },
    { year: '2026', event: 'Internacionalización', desc: 'Piloto en Santiago y Bogotá.' },
    { year: '2027', event: 'Salida Estratégica', desc: 'IPO o Fusión Corporativa.' },
  ],
  inventory: [
    { label: 'CERDO PREMIUM (KG)', value: 142, status: 'ok' },
    { label: 'SAL DE MARAS (G)', value: 8500, status: 'ok' },
    { label: 'CHILE AMAZÓNICO (G)', value: 1200, status: 'warning' },
    { label: 'ACEITE REFINADO (L)', value: 320, status: 'ok' },
  ],
  audit: [
    { id: 'QA-2026-042', type: 'Sanitaria', date: '10 Mayo 2026', result: 'APROBADO (98%)' },
    { id: 'QA-2026-038', type: 'Suministro', date: '02 Mayo 2026', result: 'VERIFICADO' },
    { id: 'QA-2026-031', type: 'Técnica', date: '25 Abril 2026', result: 'ÓPTIMO' },
  ],
  logs: [
    { time: '12:45:02', event: 'Ledger Sostenibilidad Sincronizado', hash: '0x8f2d...4a1e' },
    { time: '12:38:15', event: 'Validación PCI-DSS Completada', hash: '0x3c9a...9b2f' },
    { time: '12:15:30', event: 'Actualización de Flota Sector 4', hash: '0x7e1b...1d4c' },
    { time: '11:55:00', event: 'Snapshot Financiero Generado', hash: '0x5a8d...2e3f' },
  ]
};

// --- Localization Provider ---
function LocalizationProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('chicha_lang') || 'es';
    } catch (e) {
      return 'es';
    }
  });

  const t = useMemo(() => translations[lang] || translations.es, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('chicha_lang', lang);
    } catch (e) {}
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// --- Components ---

const DigitalAuditTrail = memo(() => (
  <div className="audit-trail-container animate-fade-up">
    <h4 className="diagnostic-label">DIGITAL AUDIT TRAIL (IMMUTABLE LOGS)</h4>
    <div className="audit-log-feed">
      {DATA_SERVICE.logs.map((log, i) => (
        <div key={i} className="audit-entry-line">
          <span>[{log.time}]</span>
          <span>{log.event.toUpperCase()}</span>
          <span className="log-hash">{log.hash}</span>
        </div>
      ))}
    </div>
  </div>
));

const SecurityDashboard = memo(() => {
  const { t } = useApp();
  return (
    <div className="container security-dashboard animate-fade-up">
      <div className="security-card">
        <h4 className="diagnostic-label">INFRASTRUCTURE SECURITY</h4>
        <div style={{ marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.8rem' }}>FIREWALL INSTITUCIONAL</span>
            <span className="diagnostic-value">ACTIVE</span>
          </div>
          <div className="firewall-status"><div className="firewall-active"></div></div>
        </div>
      </div>
      <div className="security-card">
        <h4 className="diagnostic-label">LATENCY & THROUGHPUT</h4>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
          <div><span style={{ fontSize: '0.7rem', opacity: 0.5 }}>LATENCIA</span><br/><span className="diagnostic-value">12ms</span></div>
          <div><span style={{ fontSize: '0.7rem', opacity: 0.5 }}>ENCRIPTACIÓN</span><br/><span className="diagnostic-value">AES-512</span></div>
        </div>
      </div>
    </div>
  );
});

const ExecutiveReport = memo(({ onClose }) => {
  const { t } = useApp();
  if (!t) return null;
  return (
    <div className="executive-report-overlay animate-fade-in">
      <div className="container">
        <div className="report-header">
          <div><h4 className="diagnostic-label">CONSOLIDATED REPORT</h4><h1 style={{ margin: 0, fontSize: '3rem' }}>{t.quarterlySnapshot}</h1></div>
          <button className="btn-primary" onClick={onClose}>{t.closeReport}</button>
        </div>
        <div className="report-section">
          <h3 className="diagnostic-label">FINANCIAL PERFORMANCE</h3>
          <div className="report-grid-3">
            {DATA_SERVICE.finance.map((m, i) => (
              <div key={i} className="financial-card" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <span className="diagnostic-label">{t[m.key]}</span>
                <span className="financial-value" style={{ fontSize: '3rem' }}>{m.value}</span>
                <span className="financial-growth">{m.growth} Q/Q GROWTH</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '6rem', opacity: 0.3 }}><p className="diagnostic-label">{t.confidential}</p></div>
      </div>
    </div>
  );
});

const ExecutiveProfile = memo(({ user, onGenReport }) => {
  const { t } = useApp();
  return (
    <section className="container">
      <div className="glass-card animate-fade-up" style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: '4px solid var(--seasonal-primary)' }}>
        <div><h2 style={{ margin: 0, fontSize: '1.2rem' }}>{t.accountStatus}: <span className="executive-badge">{user.tier.toUpperCase()}</span></h2><p style={{ color: 'var(--text-dim)', fontSize: '0.8rem', margin: '0.5rem 0 0 0' }}>{t.strategicPartner} | ID: CH-8829</p></div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <button className="btn-report-gen haptic-crunch" onClick={onGenReport}>{t.genReport}</button>
          <div style={{ textAlign: 'right' }}><span style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--seasonal-primary)' }}>{user.points}</span><p style={{ fontSize: '0.6rem', margin: 0, opacity: 0.5 }}>{t.opCredits}</p></div>
        </div>
      </div>
    </section>
  );
});

const FinancialDashboard = memo(() => {
  const { t } = useApp();
  return (
    <section className="container" style={{ marginTop: '3rem' }}>
      <div className="financial-hub animate-fade-up"><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><h2 className="section-title" style={{ margin: 0, textAlign: 'left' }}>{t.financialHealth}</h2><span className="executive-badge">CORPORATE LEVEL</span></div>
        <div className="financial-grid">{DATA_SERVICE.finance.map((m, i) => (<div key={i} className="financial-card"><span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', letterSpacing: '2px' }}>{t[m.key]}</span><span className="financial-value">{m.value}</span><span className="financial-growth">{m.growth} {t.vsLastYear}</span></div>))}</div>
      </div>
    </section>
  );
});

const CommandCenter = memo(() => {
  const { t } = useApp();
  return (
    <section className="container" style={{ marginTop: '4rem' }}>
      <h2 className="section-title">{t.commandCenter}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div className="forecast-panel animate-fade-up"><h4 style={{ margin: '0 0 1rem 0', opacity: 0.6, fontSize: '0.7rem' }}>{t.demandForecast}</h4><div className="sparkline-container" style={{ height: '40px' }}>{[45, 62, 58, 85, 92, 78, 65].map((v, i) => <div key={i} className="spark-bar" style={{ height: `${v}%` }}></div>)}</div><p style={{ fontSize: '0.65rem', color: 'var(--text-dim)', marginTop: '1rem' }}>Confidence: 94.2% | Peak: Friday</p></div>
        <div className="procurement-card animate-fade-up" style={{ margin: 0 }}><h4 style={{ margin: '0 0 1rem 0', opacity: 0.6, fontSize: '0.7rem' }}>{t.procurement}</h4><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}><span>Premium Pork</span><strong>+85 KG</strong></div><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginTop: '0.5rem' }}><span>Waste Efficiency</span><strong style={{ color: '#2ecc71' }}>2.4%</strong></div></div>
      </div>
      <div className="fleet-tracker animate-fade-up" style={{ height: '250px', marginTop: '2rem' }}><div className="fleet-map-grid"></div><div style={{ position: 'absolute', top: '15px', left: '15px', zIndex: 10 }}><h4 style={{ margin: 0, fontSize: '0.7rem' }}>{t.realTimeLogistics}</h4></div><div className="fleet-unit" style={{ top: '40%', left: '30%' }}></div><div className="fleet-unit" style={{ top: '60%', left: '70%' }}></div></div>
    </section>
  );
});

function AppContent() {
  const { lang, setLang, t } = useApp();
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('chicha_theme') || 'default';
    } catch (e) {
      return 'default';
    }
  });
  const [showReport, setShowReport] = useState(false);
  const [notifications, setNotifications] = useState([{ id: 1, title: 'Low Stock Surco', desc: 'Premium Pork below 20% threshold.' }, { id: 2, title: 'Sync Successful', desc: 'Sustainability ledger updated.' }]);

  useEffect(() => { 
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('chicha_theme', theme);
    } catch (e) {}
  }, [theme]);

  const dismissNotif = (id) => setNotifications(prev => prev.filter(n => n.id !== id));

  if (!t) return <div style={{ color: 'white' }}>Loading Infrastructure...</div>;

  return (
    <div className={`app theme-${theme}`}>
      <a href="#main-content" className="skip-link">Saltar al contenido principal</a>
      <div className="atmospheric-layer"></div>
      
      {showReport && <ExecutiveReport onClose={() => setShowReport(false)} />}
      
      <div className="notification-hub">
        {notifications.map(n => (
          <div key={n.id} className="notif-card animate-fade-up">
            <div><h5 style={{ margin: 0, fontSize: '0.75rem' }}>{n.title}</h5><p style={{ margin: 0, fontSize: '0.65rem', opacity: 0.6 }}>{n.desc}</p></div>
            <button onClick={() => dismissNotif(n.id)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '1rem' }}>×</button>
          </div>
        ))}
      </div>

      <header className="sticky-header visible">
        <div className="container sticky-nav">
          <h3 style={{ color: 'var(--seasonal-primary)', margin: 0, fontWeight: 900 }}>CHICHARRONERÍA</h3>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <select value={lang} onChange={(e) => setLang(e.target.value)} className="newsletter-input" style={{ width: 'auto', marginBottom: 0, padding: '0.3rem 0.8rem', fontSize: '0.7rem' }}>
              <option value="es">ESPAÑOL</option><option value="en">ENGLISH</option>
            </select>
            <select value={theme} onChange={(e) => setTheme(e.target.value)} className="newsletter-input" style={{ width: 'auto', marginBottom: 0, padding: '0.3rem 0.8rem', fontSize: '0.7rem' }}>
              <option value="default">{t.standardMode}</option><option value="summer">{t.corporateMode}</option>
            </select>
          </div>
        </div>
      </header>

      <section className="hero" style={{ height: '40vh' }}>
        <div className="hero-content animate-fade-up"><h1 className="hero-title" style={{ fontSize: '4rem', fontWeight: 900 }}>{t.tagline}</h1><p style={{ letterSpacing: '4px', opacity: 0.6 }}>{t.subTagline}</p></div>
      </section>

      <main id="main-content" className={theme === 'summer' ? 'density-high' : 'density-standard'}>
        <ExecutiveProfile user={{ tier: 'Platinum', points: 750 }} onGenReport={() => setShowReport(true)} />
        <div className="container"><DigitalAuditTrail /></div>
        <FinancialDashboard />
        <CommandCenter />
        <SecurityDashboard />
        
        <section className="container" style={{ marginTop: '4rem' }}>
          <div className="sustainability-ledger animate-fade-up" style={{ padding: '3rem' }}>
            <h2 className="section-title" style={{ margin: 0 }}>{t.sustainabilityMetrics}</h2>
            <div className="ledger-grid" style={{ marginTop: '2rem' }}><div className="ledger-item"><strong>12.4</strong><br/><small>TON CO2 SAVED</small></div><div className="ledger-item"><strong>100%</strong><br/><small>COMPOSTABLE</small></div></div>
          </div>
        </section>
      </main>

      <footer className="compliance-hub" style={{ marginTop: '6rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h3 style={{ color: 'var(--seasonal-primary)', margin: 0, fontWeight: 900 }}>CHICHARRONERÍA INSTITUTIONAL ECOSYSTEM</h3>
          <p style={{ fontSize: '0.65rem', color: 'var(--text-dim)', marginTop: '1rem' }}>SISTEMA DE GESTIÓN CERTIFICADO | 2026</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <LocalizationProvider>
      <AppContent />
    </LocalizationProvider>
  );
}

export default App;
