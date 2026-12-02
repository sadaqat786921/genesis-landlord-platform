import { useState, useSyncExternalStore } from 'react';
import { PackageOpen, FileText, FileSignature, Eye, CheckCircle2, Paperclip, ArrowRight } from 'lucide-react';
import { Btn, Card, Chip, Modal } from './ui';
import { useStore } from './store';
import { nowStamp } from './data';

/* Welcome pack (same idea in the Landlord, Tenant, Contractor and Letting Agent portals).
   LSP's Company Admin sets the pack once. It arrives with the login email and is saved here.
   The person confirms "I have received and read my welcome pack"; LSP sees the date and time. */

export const PACK_KIND = 'Landlord';
export const PACK_SENT = '15 Oct 2026, 09:12';
export const PACK_DOCS: { name: string; size: string; auto?: boolean }[] = [
  { name: "Signed management agreement", size: "PDF \u00b7 signed 1 Oct 2026", auto: true },
  { name: "Welcome to LSP", size: "PDF \u00b7 180 KB" },
  { name: "Membership details: your plan", size: "PDF \u00b7 220 KB" },
  { name: "Service benefits", size: "PDF \u00b7 310 KB" },
  { name: "Cancellation procedure", size: "PDF \u00b7 140 KB" },
  { name: "Company procedures: repairs, rent and payouts", size: "PDF \u00b7 420 KB" },
];

const KEY = 'genesis-welcome-pack';
let confirmed: string | null = (() => { try { return sessionStorage.getItem(KEY); } catch { return null; } })();
const subs = new Set<() => void>();
export const usePackConfirmed = () => useSyncExternalStore(cb => { subs.add(cb); return () => { subs.delete(cb); }; }, () => confirmed);
function confirmPack() { confirmed = nowStamp(); try { sessionStorage.setItem(KEY, confirmed); } catch { /* storage blocked */ } subs.forEach(f => f()); }

/** One line on Home until the pack is confirmed. */
export function WelcomeBar() {
  const done = usePackConfirmed(); const [open, setOpen] = useState(false);
  if (done) return null;
  return <>
    <div className="wpbar"><span className="tile t-brand" style={{ width: 36, height: 36 }}><PackageOpen size={18} /></span>
      <div className="stack grow"><b>Your welcome pack is ready</b><span className="caption">{PACK_DOCS.length} documents from LSP. Please read them and confirm.</span></div>
      <Btn icon={<ArrowRight size={16} />} onClick={() => setOpen(true)}>Open welcome pack</Btn></div>
    {open && <WelcomeModal onClose={() => setOpen(false)} />}
  </>;
}

/** The pack in Documents: every file, and whether it is confirmed. */
export function WelcomeCard() {
  const done = usePackConfirmed(); const [open, setOpen] = useState(false); const s = useStore();
  return <Card title="Welcome pack" action={<Chip tone={done ? 'ok' : 'warn'}>{done ? 'Confirmed' : 'To confirm'}</Chip>}>
    <div className="wpfiles">{PACK_DOCS.map(d => <div key={d.name} className="wpfile">{d.auto ? <FileSignature size={16} /> : <FileText size={16} />}<div className="stack grow"><b>{d.name}</b><span className="caption">{d.size}</span></div><Btn sm kind="ghost" icon={<Eye size={14} />} onClick={() => s.toast('Opening ' + d.name)}>View</Btn></div>)}</div>
    <div className="flex between wrap" style={{ gap: 8 }}><span className="caption">Sent {PACK_SENT}{done ? ` · confirmed ${done}` : ''}</span>
      {!done && <Btn sm icon={<CheckCircle2 size={14} />} onClick={() => setOpen(true)}>Confirm I've received it</Btn>}</div>
    {open && <WelcomeModal onClose={() => setOpen(false)} />}
  </Card>;
}

export function WelcomeModal({ onClose }: { onClose: () => void }) {
  const s = useStore(); const [tick, setTick] = useState(false);
  return <Modal title="Your welcome pack" sub={`From Landlord Service Plans · sent ${PACK_SENT}`} onClose={onClose}
    footer={<><Btn kind="outline" onClick={onClose}>Later</Btn><Btn icon={<CheckCircle2 size={16} />} disabled={!tick} onClick={() => { confirmPack(); s.toast('Thank you. LSP can see you have received your welcome pack.'); onClose(); }}>Confirm</Btn></>}>
    <span className="caption" style={{ fontWeight: 700 }}><Paperclip size={12} style={{ verticalAlign: -2, marginRight: 4 }} />{PACK_DOCS.length} documents</span>
    <div className="wpfiles">{PACK_DOCS.map(d => <div key={d.name} className="wpfile">{d.auto ? <FileSignature size={16} /> : <FileText size={16} />}<div className="stack grow"><b>{d.name}</b><span className="caption">{d.size}</span></div><Btn sm kind="ghost" icon={<Eye size={14} />} onClick={() => s.toast('Opening ' + d.name)}>View</Btn></div>)}</div>
    <label className="check"><input type="checkbox" checked={tick} onChange={e => setTick(e.target.checked)} /> I have received and read my welcome pack</label>
  </Modal>;
}
