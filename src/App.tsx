import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  TrendingUp, 
  Telescope, 
  Terminal, 
  Quote, 
  Globe, 
  Shield,
  RefreshCw,
  Clock
} from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

// --- API Config ---
const API_ENDPOINTS = {
  CRYPTO: 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true',
  NASA: 'https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY',
  ACTIVITY: 'https://www.boredapi.com/api/activity',
  QUOTE: 'https://api.quotable.io/random',
  TECH_NEWS: 'https://hacker-news.firebaseio.com/v0/topstories.json'
};

const Card = ({ title, icon: Icon, children, className = "", onRefresh }: any) => (
  <motion.div 
    className={`card ${className}`}
    whileHover={{ y: -8 }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
  >
    <div className="card-title">
      <Icon size={20} />
      <span>{title}</span>
      {onRefresh && (
        <button onClick={onRefresh} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}>
          <RefreshCw size={14} />
        </button>
      )}
    </div>
    {children}
  </motion.div>
);

function App() {
  const [crypto, setCrypto] = useState<any>(null);
  const [nasa, setNasa] = useState<any>(null);
  const [activity, setActivity] = useState<any>(null);
  const [quote, setQuote] = useState<any>(null);
  const [time, setTime] = useState(new Date());

  const fetchAll = async () => {
    try {
      const [c, n, a, q] = await Promise.all([
        axios.get(API_ENDPOINTS.CRYPTO),
        axios.get(API_ENDPOINTS.NASA),
        axios.get(API_ENDPOINTS.ACTIVITY),
        axios.get(API_ENDPOINTS.QUOTE)
      ]);
      setCrypto(c.data);
      setNasa(n.data);
      setActivity(a.data);
      setQuote(q.data);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00e5ff', '#7000ff']
      });
    } catch (e) {
      console.error("Fetch failed", e);
    }
  };

  useEffect(() => {
    fetchAll();
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="dashboard">
      <div className="bg-glow" style={{ top: '-100px', left: '-100px' }}></div>
      <div className="bg-glow" style={{ bottom: '-100px', right: '-100px', background: 'radial-gradient(circle, rgba(0, 229, 255, 0.05) 0%, transparent 70%)' }}></div>

      <header className="header">
        <div>
          <h1 className="logo-text">ZTH MASTER HUB</h1>
          <p className="dim-text">Precision Intelligence & Data Command Center</p>
        </div>
        <div className="card" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Clock size={20} className="accent-text" />
          <span className="font-outfit" style={{ fontSize: '1.2rem', fontWeight: 600 }}>
            {time.toLocaleTimeString()}
          </span>
        </div>
      </header>

      <div className="grid">
        {/* Market Intelligence */}
        <Card title="Market Intel" icon={TrendingUp} className="col-8">
          <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', height: '100%' }}>
            {crypto ? (
              <>
                <div>
                  <p className="dim-text">BITCOIN</p>
                  <p className="crypto-price">${crypto.bitcoin.usd.toLocaleString()}</p>
                  <p style={{ color: crypto.bitcoin.usd_24h_change > 0 ? '#4ade80' : '#f87171' }}>
                    {crypto.bitcoin.usd_24h_change.toFixed(2)}%
                  </p>
                </div>
                <div style={{ width: '1px', height: '60px', background: 'rgba(255,255,255,0.1)' }}></div>
                <div>
                  <p className="dim-text">ETHEREUM</p>
                  <p className="crypto-price">${crypto.ethereum.usd.toLocaleString()}</p>
                  <p style={{ color: crypto.ethereum.usd_24h_change > 0 ? '#4ade80' : '#f87171' }}>
                    {crypto.ethereum.usd_24h_change.toFixed(2)}%
                  </p>
                </div>
              </>
            ) : "Loading market data..."}
          </div>
        </Card>

        {/* System Health */}
        <Card title="Security" icon={Shield} className="col-4">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ padding: '10px', background: 'rgba(0,229,255,0.05)', borderRadius: '12px', border: '1px solid rgba(0,229,255,0.1)' }}>
              <p style={{ fontSize: '0.8rem' }}>Shield Status: <span style={{ color: '#4ade80' }}>ACTIVE</span></p>
            </div>
            <div style={{ padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
              <p style={{ fontSize: '0.8rem' }}>Node Sync: 100%</p>
            </div>
          </div>
        </Card>

        {/* NASA Discovery */}
        <Card title="Deep Space Exploration" icon={Telescope} className="col-4 row-2">
          {nasa ? (
            <>
              <img src={nasa.url} className="nasa-img" alt="Space" />
              <h4 style={{ marginTop: '15px', fontSize: '1rem' }}>{nasa.title}</h4>
              <p className="dim-text" style={{ marginTop: '10px', fontSize: '0.8rem', height: '80px', overflow: 'hidden' }}>
                {nasa.explanation}
              </p>
              <button className="btn-action" onClick={() => window.open(nasa.url, '_blank')}>View High Res</button>
            </>
          ) : "Accessing satellite feed..."}
        </Card>

        {/* Dev Challenges */}
        <Card title="Developer Mission" icon={Terminal} className="col-4">
          <div style={{ background: '#000', padding: '15px', borderRadius: '12px', borderLeft: '3px solid var(--accent-primary)' }}>
            <p style={{ fontFamily: 'monospace', color: '#4ade80' }}>$ current_task --intel</p>
            <p style={{ marginTop: '10px', fontSize: '0.9rem' }}>
              {activity ? activity.activity : "Generating next mission..."}
            </p>
          </div>
          <button className="btn-action" onClick={() => axios.get(API_ENDPOINTS.ACTIVITY).then(r => setActivity(r.data))}>
            New Mission
          </button>
        </Card>

        {/* Global Insight */}
        <Card title="Daily Insight" icon={Quote} className="col-4">
          {quote ? (
            <div style={{ position: 'relative' }}>
              <p style={{ fontSize: '1.1rem', fontStyle: 'italic', lineHeight: 1.5 }}>
                "{quote.content}"
              </p>
              <p style={{ marginTop: '15px', color: 'var(--accent-secondary)', textAlign: 'right', fontWeight: 600 }}>
                — {quote.author}
              </p>
            </div>
          ) : "Decrypting wisdom..."}
        </Card>

        {/* Network Monitor */}
        <Card title="Tech Network" icon={Globe} className="col-8">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
            <div style={{ textAlign: 'center' }}>
              <p className="dim-text">Latency</p>
              <p style={{ fontSize: '1.2rem', fontWeight: 700 }}>24ms</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p className="dim-text">Uptime</p>
              <p style={{ fontSize: '1.2rem', fontWeight: 700 }}>99.99%</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p className="dim-text">Region</p>
              <p style={{ fontSize: '1.2rem', fontWeight: 700 }}>SEA-1</p>
            </div>
          </div>
        </Card>
      </div>

      <footer style={{ marginTop: '60px', textAlign: 'center', opacity: 0.4 }}>
        <p>© 2026 ZTH Master Ecosystem. Engineered by Ko Paing 🥧</p>
      </footer>
    </div>
  );
}

export default App;
