import { useEffect, useMemo, useRef, useState } from 'react';
import AriiOrb from './components/AriiOrb';
import TabBar from './components/TabBar';
import AriiSheet from './components/AriiSheet';
import PropertyWizard from './components/PropertyWizard';
import SettingsSheet from './components/SettingsSheet';
import HomeScreen from './screens/HomeScreen';
import PropertiesScreen from './screens/PropertiesScreen';
import TasksScreen from './screens/TasksScreen';
import PaymentsScreen from './screens/PaymentsScreen';
import CommunityScreen from './screens/CommunityScreen';
import { buildTheme } from './theme';
import { INITIAL_TASKS, INITIAL_VENDOR_JOBS, INITIAL_MESSAGE, STATUS_ORDER } from './data';
import { ariiReply } from './reply';

const SETTINGS_KEY = 'arii.settings.v1';

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore malformed/unavailable storage */
  }
  return null;
}

export default function App() {
  const saved = useMemo(loadSettings, []);

  const [colorScheme, setColorScheme] = useState(saved?.colorScheme || 'Ink Navy');
  const [keepGreenForMoney, setKeepGreenForMoney] = useState(saved?.keepGreenForMoney || false);
  const [startRole, setStartRole] = useState(saved?.startRole || 'owner');

  const [role, setRole] = useState(saved?.startRole || 'owner');
  const [tab, setTab] = useState('home');
  const [ariiOpen, setAriiOpen] = useState(false);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(0);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [taskFilter, setTaskFilter] = useState('all');
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [vendorJobs, setVendorJobs] = useState(INITIAL_VENDOR_JOBS);

  const msgRef = useRef(null);
  useEffect(() => {
    if (msgRef.current) msgRef.current.scrollTop = msgRef.current.scrollHeight;
  }, [messages, ariiOpen]);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ colorScheme, keepGreenForMoney, startRole }));
  }, [colorScheme, keepGreenForMoney, startRole]);

  const T = useMemo(() => buildTheme(colorScheme, keepGreenForMoney), [colorScheme, keepGreenForMoney]);

  function send(text) {
    const reply = ariiReply(text);
    setMessages((m) => [...m, { from: 'user', text }, { from: 'arii', ...reply }]);
  }

  function askAbout(q) {
    setAriiOpen(true);
    send(q);
  }

  function submitInput(e) {
    e.preventDefault();
    const v = input.trim();
    if (v) {
      send(v);
      setInput('');
    }
  }

  function advanceTask(id) {
    setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, status: STATUS_ORDER[t.status] } : t)));
  }
  function advanceVendorJob(id) {
    setVendorJobs((vs) => vs.map((v) => (v.id === id ? { ...v, status: STATUS_ORDER[v.status] } : v)));
  }

  function wizNext() {
    setWizardStep((s) => {
      if (s >= 2) {
        setWizardOpen(false);
        return 0;
      }
      return s + 1;
    });
  }
  function wizBack() {
    setWizardStep((s) => Math.max(0, s - 1));
  }

  return (
    <div className="app-page" style={{ background: '#F4EEE2' }}>
      <div className="app-shell" style={{ background: '#F4EEE2' }}>
        {tab === 'home' && (
          <HomeScreen
            T={T}
            role={role}
            setRole={setRole}
            onOpenArii={() => setAriiOpen(true)}
            onOpenSettings={() => setSettingsOpen(true)}
            onAskRent={() => askAbout("How's rent collection?")}
            onAskOverdue={() => askAbout('Any overdue tasks?')}
          />
        )}
        {tab === 'properties' && (
          <PropertiesScreen
            T={T}
            role={role}
            tasks={tasks}
            vendorJobs={vendorJobs}
            onOpenWizard={() => {
              setWizardStep(0);
              setWizardOpen(true);
            }}
            onAskAbout={askAbout}
          />
        )}
        {tab === 'tasks' && (
          <TasksScreen
            T={T}
            role={role}
            tasks={tasks}
            vendorJobs={vendorJobs}
            taskFilter={taskFilter}
            setTaskFilter={setTaskFilter}
            onAdvanceTask={advanceTask}
            onAdvanceVendorJob={advanceVendorJob}
          />
        )}
        {tab === 'payments' && <PaymentsScreen T={T} role={role} />}
        {tab === 'community' && <CommunityScreen T={T} />}

        <div className="fixed-dock">
          <div className="dock-inner">
            <button
              onClick={() => setAriiOpen(true)}
              style={{
                position: 'absolute',
                right: 18,
                bottom: 98,
                cursor: 'pointer',
                border: 'none',
                background: 'none',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                animation: 'floatOrb 5s ease-in-out infinite',
                pointerEvents: 'auto',
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: T.ink,
                  background: 'rgba(255,255,255,0.92)',
                  padding: '8px 12px',
                  borderRadius: 999,
                  boxShadow: '0 6px 16px -6px rgba(15,40,30,0.35)',
                  border: '1px solid rgba(228,197,136,0.4)',
                }}
              >
                Ask ARII
              </span>
              <span style={{ filter: 'drop-shadow(0 10px 20px rgba(120,88,36,0.45))' }}>
                <AriiOrb size={58} />
              </span>
            </button>
            <TabBar tab={tab} setTab={setTab} ink={T.ink} />
          </div>
        </div>
      </div>

      <AriiSheet
        open={ariiOpen}
        onClose={() => setAriiOpen(false)}
        T={T}
        messages={messages}
        input={input}
        setInput={setInput}
        onSubmit={submitInput}
        onChip={send}
        msgRef={msgRef}
      />

      <PropertyWizard
        open={wizardOpen}
        step={wizardStep}
        onNext={wizNext}
        onBack={wizBack}
        onClose={() => setWizardOpen(false)}
        T={T}
      />

      <SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        T={T}
        colorScheme={colorScheme}
        setColorScheme={setColorScheme}
        keepGreenForMoney={keepGreenForMoney}
        setKeepGreenForMoney={setKeepGreenForMoney}
        startRole={startRole}
        setStartRole={setStartRole}
      />
    </div>
  );
}
