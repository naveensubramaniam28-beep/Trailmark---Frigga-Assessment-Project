import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, CalendarDays, Check, ChevronDown, CircleHelp, Clock3, Plus, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';

const statuses = ['Applied', 'Interview', 'Offer', 'Rejected'];
const blank = { company: '', role: '', status: 'Applied', location: '', dateApplied: new Date().toISOString().slice(0, 10), notes: '' };
const demo = [
  { _id: 'sample-1', company: 'Linear', role: 'Frontend Engineer Intern', status: 'Interview', location: 'Remote · US', dateApplied: '2026-06-14', notes: 'First round with the product team.' },
  { _id: 'sample-2', company: 'Notion', role: 'Software Engineer Intern', status: 'Applied', location: 'New York, NY', dateApplied: '2026-06-12', notes: '' },
  { _id: 'sample-3', company: 'Vercel', role: 'Developer Experience Intern', status: 'Applied', location: 'Remote · US', dateApplied: '2026-06-10', notes: 'Tailored portfolio for DX.' },
  { _id: 'sample-4', company: 'Figma', role: 'Product Engineering Intern', status: 'Offer', location: 'San Francisco, CA', dateApplied: '2026-06-06', notes: 'Offer call scheduled.' },
  { _id: 'sample-5', company: 'Stripe', role: 'Full Stack Intern', status: 'Rejected', location: 'Seattle, WA', dateApplied: '2026-06-02', notes: '' },
];
const colors = ['#4467ee', '#171717', '#292c34', '#6b68e8', '#4d75db', '#dc775b', '#50a180'];
const initials = (name) => name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
const dateLabel = (value) => new Date(`${value}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export default function App() {
  const [applications, setApplications] = useState([]);
  const [demoMode, setDemoMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All applications');
  const [sort, setSort] = useState('Newest first');
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blank);
  const [formError, setFormError] = useState('');

  async function load() {
    setLoading(true);
    try {
      const response = await fetch('/api/applications');
      if (!response.ok) throw new Error('Could not connect to the API.');
      const data = await response.json();
      setApplications(data); setDemoMode(false); setError('');
    } catch {
      setApplications(demo); setDemoMode(true); setError('Showing sample data. Connect MongoDB and start the API to save your own applications.');
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return applications.filter((app) => (filter === 'All applications' || app.status === filter) && (!q || `${app.company} ${app.role} ${app.location}`.toLowerCase().includes(q)))
      .sort((a, b) => sort === 'Newest first' ? new Date(b.dateApplied) - new Date(a.dateApplied) : new Date(a.dateApplied) - new Date(b.dateApplied));
  }, [applications, filter, query, sort]);
  const counts = useMemo(() => Object.fromEntries(statuses.map((status) => [status, applications.filter((app) => app.status === status).length])), [applications]);
  const openNew = () => { setEditing(null); setForm({ ...blank, dateApplied: new Date().toISOString().slice(0, 10) }); setFormError(''); setModal(true); };
  const openEdit = (app) => { setEditing(app); setForm({ ...blank, ...app, dateApplied: new Date(app.dateApplied).toISOString().slice(0, 10) }); setFormError(''); setModal(true); };
  async function save(event) {
    event.preventDefault(); setFormError('');
    if (!form.company.trim() || !form.role.trim()) return setFormError('Add a company and a role to continue.');
    if (demoMode) return setFormError('Start the API and connect MongoDB before saving changes.');
    try {
      const response = await fetch(editing ? `/api/applications/${editing._id}` : '/api/applications', { method: editing ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not save application.');
      await load(); setModal(false);
    } catch (err) { setFormError(err.message); }
  }
  async function remove(app) {
    if (demoMode || !window.confirm(`Delete your ${app.role} application at ${app.company}?`)) return;
    try { const response = await fetch(`/api/applications/${app._id}`, { method: 'DELETE' }); if (!response.ok) throw new Error(); await load(); }
    catch { setError('We couldn’t delete that application. Please try again.'); }
  }
  async function quickStatus(app, status) {
    if (demoMode) return;
    try { const response = await fetch(`/api/applications/${app._id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) }); if (!response.ok) throw new Error(); await load(); }
    catch { setError('We couldn’t update the status. Please try again.'); }
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#top"><span className="brand-mark"><span /></span><span>trailmark<span className="brand-dot">.</span></span></a>
      <div className="workspace-switch"><span className="workspace-avatar">N</span><span className="workspace-copy"><b>My workspace</b><small>Personal</small></span><ChevronDown size={15} /></div>
      <div className="nav-label">WORKSPACE</div>
      <button className="nav-item active"><BriefcaseBusiness size={17} strokeWidth={1.8} /><span>Applications</span><span className="nav-count">{applications.length}</span></button>
      <button className="nav-item" onClick={() => setFilter(filter === 'Interview' ? 'All applications' : 'Interview')}><CalendarDays size={17} strokeWidth={1.8} /><span>Upcoming</span><span className="nav-count">{counts.Interview || 0}</span></button>
      <div className="sidebar-bottom"><div className="tip-card"><div className="tip-icon"><Sparkles size={15} /></div><b>A little progress adds up.</b><p>Keep showing up for the work you want.</p><span>YOU’VE GOT THIS <span>✳</span></span></div><button className="nav-item help"><CircleHelp size={17} /><span>Help & feedback</span></button><div className="profile"><div className="profile-avatar">N</div><span><b>Nisha</b><small>Free plan</small></span><button aria-label="Profile menu">···</button></div></div>
    </aside>

    <main className="main" id="top">
      <header className="topbar"><div className="breadcrumbs">Workspace <span>/</span> <b>Applications</b></div><div className="top-actions"><button className="icon-btn" title="Notifications"><span className="notification-dot" /><span className="bell">♧</span></button><span className="top-avatar">N</span></div></header>
      <section className="content">
        <div className="page-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> YOUR CAREER, IN MOTION</div><h1>Applications<span className="heading-period">.</span></h1><p className="intro">A little more organized. A lot less on your mind.</p></div><button className="primary-btn" onClick={openNew}><Plus size={17} strokeWidth={2.5} /> Add application</button></div>
        {error && <div className="notice"><span className="notice-indicator" />{error}<button onClick={() => setError('')} aria-label="Dismiss"><X size={15} /></button></div>}
        <section className="stats-grid" aria-label="Application summary">
          <Stat label="TOTAL APPLICATIONS" value={applications.length} icon={<BriefcaseBusiness size={16} />} note="Your journey so far" tone="blue" />
          <Stat label="IN PROGRESS" value={(counts.Applied || 0) + (counts.Interview || 0)} icon={<Clock3 size={16} />} note="Keep the momentum" tone="amber" />
          <Stat label="INTERVIEWS" value={counts.Interview || 0} icon={<CalendarDays size={16} />} note="Doors are opening" tone="violet" />
          <Stat label="OFFERS RECEIVED" value={counts.Offer || 0} icon={<Check size={16} />} note="A reason to celebrate" tone="green" />
        </section>
        <section className="board">
          <div className="board-header"><div><h2>Your applications</h2><p>Every step forward, all in one place.</p></div><button className="text-btn" onClick={openNew}><Plus size={15} /> Add new</button></div>
          <div className="toolbar"><div className="searchbox"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search company or role..." aria-label="Search applications" /><kbd>⌘ K</kbd></div><div className="toolbar-right"><div className="select-wrap"><SlidersHorizontal size={15} /><select aria-label="Filter applications" value={filter} onChange={(e) => setFilter(e.target.value)}><option>All applications</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select><ChevronDown size={13} /></div><div className="select-wrap sort-wrap"><select aria-label="Sort applications" value={sort} onChange={(e) => setSort(e.target.value)}><option>Newest first</option><option>Oldest first</option></select><ChevronDown size={13} /></div></div></div>
          <div className="table-wrap"><table><thead><tr><th>COMPANY & ROLE</th><th>STATUS</th><th>DATE APPLIED</th><th>LOCATION</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>
            {!loading && filtered.map((app, index) => <tr key={app._id} onDoubleClick={() => !demoMode && openEdit(app)}><td><div className="company-cell"><div className="company-logo" style={{ '--logo-color': colors[index % colors.length] }}>{initials(app.company)}</div><div><b>{app.company}</b><span>{app.role}</span></div></div></td><td><Status app={app} onChange={quickStatus} disabled={demoMode} /></td><td className="date-cell">{dateLabel(app.dateApplied)}</td><td className="location-cell">{app.location || '—'}</td><td><div className="row-actions"><button title="Edit application" onClick={() => openEdit(app)}>Edit</button><button title="Delete application" onClick={() => remove(app)}><X size={15} /></button></div></td></tr>)}
            {!loading && filtered.length === 0 && <tr><td colSpan="5"><div className="empty"><span className="empty-icon"><Search size={20} /></span><b>{applications.length ? 'No applications match.' : 'Your next chapter starts here.'}</b><p>{applications.length ? 'Try another search or filter.' : 'Add an application and keep your search moving.'}</p>{!applications.length && <button className="primary-btn small" onClick={openNew}><Plus size={15} /> Add your first application</button>}</div></td></tr>}
            {loading && <tr><td colSpan="5"><div className="empty"><span className="loading-dot" /> Loading your applications…</div></td></tr>}
          </tbody></table></div>
          <div className="board-footer"><span>Showing <b>{filtered.length ? `1–${filtered.length}` : '0'}</b> of <b>{applications.length}</b> applications</span><div className="pagination"><button disabled aria-label="Previous page"><ArrowDown size={14} /></button><button className="page-current">1</button><button disabled aria-label="Next page"><ArrowUpRight size={14} /></button></div></div>
        </section>
        <footer className="page-footer"><span>Made for the in-between moments.</span><span>One step at a time <span className="footer-flower">✳</span></span></footer>
      </section>
    </main>

    {modal && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(false); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> KEEP IT MOVING</div><h2 id="modal-title">{editing ? 'Update application' : 'Add an application'}</h2><p>A few details to help you keep track.</p></div><button className="close-btn" onClick={() => setModal(false)} aria-label="Close"><X size={18} /></button></div><form onSubmit={save}><label>Company <span>*</span><input autoFocus maxLength="80" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="e.g. Acme Inc." /></label><label>Role <span>*</span><input maxLength="100" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g. Product designer" /></label><div className="form-row"><label>Status<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label><label>Date applied<input type="date" value={form.dateApplied} onChange={(e) => setForm({ ...form, dateApplied: e.target.value })} /></label></div><label>Location <small>(optional)</small><input maxLength="100" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="e.g. Remote or San Francisco, CA" /></label><label>Notes <small>(optional)</small><textarea maxLength="1000" rows="3" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Anything you’d like to remember…" /></label>{formError && <div className="form-error">{formError}</div>}<div className="modal-actions"><button type="button" className="cancel-btn" onClick={() => setModal(false)}>Cancel</button><button type="submit" className="primary-btn">{editing ? 'Save changes' : 'Add application'} <ArrowUpRight size={15} /></button></div></form></section></div>}
  </div>;
}

function Stat({ label, value, icon, note, tone }) { return <div className="stat-card"><div className="stat-top"><span>{label}</span><span className={`stat-icon ${tone}`}>{icon}</span></div><div className="stat-number">{value}</div><div className="stat-note"><span className={`stat-bullet ${tone}`} />{note}</div></div>; }
function Status({ app, onChange, disabled }) { return <select className={`status-pill status-${app.status.toLowerCase()}`} value={app.status} disabled={disabled} onChange={(e) => onChange(app, e.target.value)} aria-label={`Status for ${app.company}`}><option value="Applied">● Applied</option><option value="Interview">● Interview</option><option value="Offer">● Offer</option><option value="Rejected">● Rejected</option></select>; }
