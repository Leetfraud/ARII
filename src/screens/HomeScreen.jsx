import Hero from './home/Hero';
import OwnerHome from './home/OwnerHome';
import ManagerHome from './home/ManagerHome';
import VendorHome from './home/VendorHome';

export default function HomeScreen({ T, role, setRole, onOpenArii, onOpenSettings, onAskRent, onAskOverdue }) {
  const briefingText =
    role === 'vendor'
      ? "You're on a 6-week on-time streak — 2 more jobs to Gold. One job is open this week."
      : "Cedar Row's compliance is overdue and 3 units are behind on rent. Let's sort it.";

  return (
    <div>
      <Hero T={T} role={role} setRole={setRole} briefingText={briefingText} onOpenArii={onOpenArii} onOpenSettings={onOpenSettings} />
      <div style={{ padding: '0 18px', marginTop: -26, position: 'relative', zIndex: 5 }}>
        {role === 'owner' && <OwnerHome T={T} onAskRent={onAskRent} onAskOverdue={onAskOverdue} />}
        {role === 'manager' && <ManagerHome T={T} onAskOverdue={onAskOverdue} />}
        {role === 'vendor' && <VendorHome T={T} />}
      </div>
      <div style={{ height: 20 }} />
    </div>
  );
}
