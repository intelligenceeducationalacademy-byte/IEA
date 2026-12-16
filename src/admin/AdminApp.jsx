import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, BookOpen, CalendarDays, CheckCircle2, ExternalLink, Eye, EyeOff, Info, Loader2, Lock, LogOut, Megaphone, RotateCcw, Save, Trophy, UserRound } from 'lucide-react';
import { validate } from '../content/schema';
import { api, ApiError } from './api';
import { AdminCtx, FileCtx } from './context';
import { AboutEditor, CoursesEditor, EventsEditor, NoticesEditor, ResultsEditor, SiteEditor } from './editors';

const TABS = [
  { id: 'notices', label: 'Notice board', icon: Megaphone, Editor: NoticesEditor },
  { id: 'events', label: 'Events & activities', icon: CalendarDays, Editor: EventsEditor },
  { id: 'results', label: 'Results', icon: Trophy, Editor: ResultsEditor },
  { id: 'courses', label: 'Courses', icon: BookOpen, Editor: CoursesEditor },
  { id: 'about', label: 'About & founder', icon: UserRound, Editor: AboutEditor },
  { id: 'site', label: 'Contact & site info', icon: Info, Editor: SiteEditor },
];
const LABEL = Object.fromEntries(TABS.map((t) => [t.id, t.label]));

function usePageSetup() {
  useEffect(() => {
    document.title = 'Admin · IEA';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);
}

export default function AdminApp() {
  usePageSetup();
  const [phase, setPhase] = useState('loading'); // loading | unconfigured | login | panel | offline
  const [expiresAt, setExpiresAt] = useState(null);
  const [busy, setBusy] = useState(false); // the server said "too many requests"

  const check = useCallback(async () => {
    try {
      const s = await api.session();
      if (!s.configured) return setPhase('unconfigured');
      setExpiresAt(s.expiresAt);
      setPhase(s.authenticated ? 'panel' : 'login');
    } catch (e) {
      setBusy(e?.status === 429);
      setPhase('offline');
    }
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- first load of the session from the server
  useEffect(() => { check(); }, [check]);

  return (
    <div className="min-h-screen bg-slate-100 font-body text-gray-900">
      {phase === 'loading' && <Centered><Loader2 className="h-8 w-8 animate-spin text-navy" /></Centered>}
      {phase === 'offline' && (
        <Centered>
          <Card title={busy ? 'Too many requests' : 'Cannot reach the server'}>
            <p className="text-sm text-gray-600">{busy ? 'Please wait a minute, then try again.' : 'The admin panel needs its server functions. Check your connection, then try again.'}</p>
            <button onClick={check} className="mt-4 rounded-lg bg-navy px-4 py-2 font-semibold text-white">Try again</button>
          </Card>
        </Centered>
      )}
      {phase === 'unconfigured' && (
        <Centered>
          <Card title="Admin login is not set up yet">
            <ol className="list-decimal space-y-2 pl-5 text-sm text-gray-700">
              <li>On your computer run <code className="rounded bg-gray-100 px-1">npm run admin:setup</code> and choose a password.</li>
              <li>Copy <b>ADMIN_PASSWORD_HASH</b> and <b>SESSION_SECRET</b> into Vercel → Project → Settings → Environment Variables.</li>
              <li>Also add <b>GITHUB_TOKEN</b> and <b>GITHUB_REPO</b> so saves can publish.</li>
              <li>Redeploy, then reload this page.</li>
            </ol>
          </Card>
        </Centered>
      )}
      {phase === 'login' && (
        <Centered>
          <LoginCard onDone={check} />
        </Centered>
      )}
      {phase === 'panel' && <Panel expiresAt={expiresAt} onSession={setExpiresAt} onLoggedOut={() => setPhase('login')} />}
    </div>
  );
}

function Centered({ children }) {
  return <div className="flex min-h-screen items-center justify-center p-4">{children}</div>;
}

function Card({ title, children }) {
  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl sm:p-8">
      <h1 className="mb-4 text-xl font-bold text-navy">{title}</h1>
      {children}
    </div>
  );
}

function LoginCard({ onDone, again }) {
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    if (!password || busy) return;
    setBusy(true);
    setError('');
    try {
      await api.login(password);
      setPassword('');
      await onDone();
    } catch (err) {
      setError(err instanceof ApiError && err.status === 401 ? 'Wrong password.' : err.message);
      setBusy(false);
    }
  }

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl sm:p-8">
      <div className="mb-6 flex flex-col items-center text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold"><Lock className="h-6 w-6" /></div>
        <h1 className="text-xl font-bold text-navy">{again ? 'Please log in again' : 'IEA Admin'}</h1>
        <p className="mt-1 text-sm text-gray-500">{again ? 'Your session ended. Your changes are still here.' : 'Enter the admin password to manage the website.'}</p>
      </div>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="admin-password" className="mb-1 block text-sm font-semibold text-gray-800">Password</label>
          <div className="relative">
            <input id="admin-password" type={show ? 'text' : 'password'} autoComplete="current-password" autoFocus required maxLength={256}
              value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 pr-11 outline-none focus:border-navy focus:ring-2 focus:ring-navy/15" />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-gray-500 hover:text-gray-800">
              {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={busy || !password}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy py-2.5 font-semibold text-white hover:bg-navy-light disabled:opacity-60">
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}Log in
        </button>
      </form>
      {!again && <a href="/" className="mt-6 block text-center text-sm text-gray-500 hover:text-navy">← Back to website</a>}
    </div>
  );
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const fmtTime = (ms) => new Date(ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

function Panel({ expiresAt, onSession, onLoggedOut }) {
  const [state, setState] = useState(null); // { saved, draft, versions, store }
  const [loadError, setLoadError] = useState('');
  const [tab, setTab] = useState(() => (TABS.some((t) => `#${t.id}` === window.location.hash) ? window.location.hash.slice(1) : 'notices'));
  const [uploads, setUploads] = useState([]); // { path, ref, url }
  const [serverErrors, setServerErrors] = useState({}); // from a 422 answer
  const [checking, setChecking] = useState(false); // after a failed save, re-check fields as they change
  const [status, setStatus] = useState(null); // { kind: 'saving'|'published'|'saved'|'error'|'conflict', ... }
  const [needLogin, setNeedLogin] = useState(false);
  const retry = useRef(null);

  const load = useCallback(async () => {
    setLoadError('');
    try {
      const r = await api.load();
      setState({ saved: r.files, draft: r.files, versions: r.versions, store: r.store });
      setServerErrors({});
      setChecking(false);
    } catch (e) {
      if (e.status === 401) return onLoggedOut();
      setLoadError(e.message);
    }
  }, [onLoggedOut]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- first load of the content from the server
  useEffect(() => { load(); }, [load]);

  const changed = useMemo(() => (state ? TABS.map((t) => t.id).filter((id) => !same(state.saved[id], state.draft[id])) : []), [state]);
  const dirty = changed.length > 0;
  const errors = useMemo(() => {
    if (!checking || !state) return serverErrors;
    const m = {};
    for (const id of changed) validate(id, state.draft[id]).errors.forEach((x) => { m[`${id}:${x.path}`] = x.message; });
    return m;
  }, [checking, serverErrors, state, changed]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  useEffect(() => { window.history.replaceState(null, '', `#${tab}`); }, [tab]);

  const previews = useMemo(() => Object.fromEntries(uploads.map((u) => [u.path, u.url])), [uploads]);
  const videos = useMemo(() => {
    const all = [...(state?.saved.events?.events || []), ...(state?.draft.events?.events || [])].flatMap((e) => (e.media || []).filter((m) => m.type === 'video' && m.src?.startsWith('/uploads/videos/')).map((m) => m.src));
    return [...new Set(all)];
  }, [state]);
  const ctx = useMemo(() => ({ previews, errors, addUpload: (u) => setUploads((list) => [...list.filter((x) => x.path !== u.path), u]) }), [previews, errors]);

  const setFile = (id) => (value) => setState((s) => ({ ...s, draft: { ...s.draft, [id]: value } }));

  async function save() {
    if (!dirty || status?.kind === 'saving') return;
    // Check everything in the browser first, with the same rules the server uses.
    const files = {};
    const errs = {};
    for (const id of changed) {
      const { value, errors: e } = validate(id, state.draft[id]);
      files[id] = value;
      e.forEach((x) => { errs[`${id}:${x.path}`] = x.message; });
    }
    setServerErrors({});
    if (Object.keys(errs).length) {
      setChecking(true);
      const first = Object.keys(errs)[0].split(':')[0];
      setTab(first);
      setStatus({ kind: 'error' });
      return;
    }
    setStatus({ kind: 'saving' });
    try {
      const r = await api.save(files, Object.fromEntries(changed.map((id) => [id, state.versions[id]])), uploads.map(({ path, ref }) => ({ path, ref })));
      setState((s) => ({ ...s, saved: { ...s.saved, ...files }, draft: { ...s.draft, ...files }, versions: { ...s.versions, ...r.versions } }));
      setChecking(false);
      setUploads((list) => list.filter((u) => !JSON.stringify(files).includes(`"${u.path}"`)));
      setStatus(r.store === 'github'
        ? { kind: 'published', commit: r.commit, at: Date.now(), what: changed.map((id) => LABEL[id]).join(', ') }
        : { kind: 'saved', what: changed.map((id) => LABEL[id]).join(', ') });
    } catch (e) {
      if (e.status === 401) { retry.current = save; setNeedLogin(true); setStatus(null); return; }
      if (e.status === 409) return setStatus({ kind: 'conflict', message: e.message });
      if (e.status === 422 && e.data?.errors) {
        const m = {};
        e.data.errors.forEach((x) => { m[`${x.file}:${x.path}`] = x.message; });
        setServerErrors(m);
        return setStatus({ kind: 'error' });
      }
      setStatus({ kind: 'error', message: e.message });
    }
  }

  function discard() {
    if (!window.confirm('Throw away all changes that are not saved yet?')) return;
    setState((s) => ({ ...s, draft: s.saved }));
    setServerErrors({});
    setChecking(false);
    setStatus(null);
  }

  async function reloadLatest() {
    if (dirty && !window.confirm('Load the latest saved content? Your unsaved changes will be lost.')) return;
    setStatus(null);
    setState(null);
    await load();
  }

  async function logout() {
    if (dirty && !window.confirm('You have unsaved changes. Log out anyway?')) return;
    try { await api.logout(); } catch { /* cookie is cleared or already gone */ }
    onLoggedOut();
  }

  if (loadError) {
    return (
      <Centered>
        <Card title="Could not load the content">
          <p className="text-sm text-gray-600">{loadError}</p>
          <button onClick={load} className="mt-4 rounded-lg bg-navy px-4 py-2 font-semibold text-white">Try again</button>
        </Card>
      </Centered>
    );
  }
  if (!state) return <Centered><Loader2 className="h-8 w-8 animate-spin text-navy" /></Centered>;

  const Tab = TABS.find((t) => t.id === tab) || TABS[0];
  const errorCount = (id) => Object.keys(errors).filter((k) => k.startsWith(`${id}:`)).length;

  return (
    <AdminCtx.Provider value={ctx}>
      <header className="sticky top-0 z-30 border-b border-navy-dark bg-navy text-white shadow">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-2.5 sm:px-6">
          <div className="min-w-0 flex-1">
            <p className="truncate font-heading text-base font-bold sm:text-lg">IEA Admin</p>
            <p className="truncate text-xs text-white/70">
              {state.store === 'local' ? 'Test mode: saves to files on this computer' : 'Saving publishes to the live website'}
              {expiresAt ? ` · logged in until ${fmtTime(expiresAt)}` : ''}
            </p>
          </div>
          <a href="/" target="_blank" rel="noopener" className="hidden items-center gap-1 rounded-lg px-3 py-2 text-sm text-white/85 hover:bg-white/10 sm:inline-flex">
            View site <ExternalLink className="h-3.5 w-3.5" />
          </a>
          {dirty && (
            <button onClick={discard} className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-sm text-white/85 hover:bg-white/10 sm:px-3" title="Undo all unsaved changes">
              <RotateCcw className="h-4 w-4" /><span className="hidden sm:inline">Undo all</span>
            </button>
          )}
          <button onClick={save} disabled={!dirty || status?.kind === 'saving'}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gold px-3 py-2 text-sm font-bold text-navy-dark shadow hover:bg-gold-light disabled:cursor-not-allowed disabled:bg-white/20 disabled:text-white/60 sm:px-4">
            {status?.kind === 'saving' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {status?.kind === 'saving' ? 'Saving…' : dirty ? (state.store === 'github' ? 'Publish' : 'Save') : 'Saved'}
          </button>
          <button onClick={logout} className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-sm text-white/85 hover:bg-white/10" title="Log out">
            <LogOut className="h-4 w-4" /><span className="hidden md:inline">Log out</span>
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-3 py-4 sm:px-6 lg:flex-row lg:gap-6 lg:py-6">
        <nav aria-label="Sections" className="-mx-3 overflow-x-auto px-3 lg:mx-0 lg:w-60 lg:shrink-0 lg:overflow-visible lg:px-0">
          <ul className="flex gap-2 lg:sticky lg:top-20 lg:flex-col lg:gap-1">
            {TABS.map((t) => {
              const Icon = t.icon;
              const n = errorCount(t.id);
              return (
                <li key={t.id} className="shrink-0">
                  <button onClick={() => setTab(t.id)} aria-current={tab === t.id ? 'page' : undefined}
                    className={`flex w-full items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
                      tab === t.id ? 'bg-white text-navy shadow-sm ring-1 ring-gray-200' : 'text-gray-600 hover:bg-white/70'}`}>
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="flex-1">{t.label}</span>
                    {n > 0 ? <span className="rounded-full bg-red-600 px-1.5 text-[11px] text-white">{n}</span>
                      : changed.includes(t.id) ? <span className="h-2 w-2 rounded-full bg-gold" title="Unsaved changes" /> : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <main className="min-w-0 flex-1 space-y-4 pb-24">
          <StatusBanner key={status?.commit || status?.kind || "none"} status={status} onReload={reloadLatest} errors={errors} onClose={() => setStatus(null)} onJump={(id) => setTab(id)} />
          <FileCtx.Provider value={Tab.id}>
            <Tab.Editor data={state.draft[Tab.id]} set={setFile(Tab.id)} videos={videos} />
          </FileCtx.Provider>
        </main>
      </div>

      {needLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/70 p-4">
          <LoginCard again onDone={async () => {
            const s = await api.session();
            onSession(s.expiresAt);
            setNeedLogin(false);
            const fn = retry.current; retry.current = null;
            if (fn) fn();
          }} />
        </div>
      )}
    </AdminCtx.Provider>
  );
}

function StatusBanner({ status, errors, onReload, onClose, onJump }) {
  const [now, setNow] = useState(() => Date.now());
  const [live, setLive] = useState(false);
  const commit = status?.kind === 'published' ? status.commit : null;

  // After publishing, watch the live site's build stamp until the new version is up.
  useEffect(() => {
    if (!commit) return undefined;
    let stop = false;
    const tick = async () => {
      setNow(Date.now());
      try {
        const r = await fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' });
        const v = r.ok ? await r.json() : null;
        if (!stop && v?.commit === commit) { setLive(true); return; }
      } catch { /* keep waiting */ }
      if (!stop) setTimeout(tick, 10000);
    };
    const t = setTimeout(tick, 5000);
    return () => { stop = true; clearTimeout(t); };
  }, [commit]);

  if (!status || status.kind === 'saving') return null;
  const box = 'flex items-start gap-3 rounded-2xl border p-4 text-sm';
  const close = <button onClick={onClose} className="ml-auto shrink-0 text-xs font-semibold opacity-70 hover:opacity-100">Close</button>;

  if (status.kind === 'published') {
    const secs = Math.max(0, Math.round((now - status.at) / 1000));
    return (
      <div role="status" className={`${box} ${live ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-blue-200 bg-blue-50 text-blue-900'}`}>
        {live ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" /> : <Loader2 className="mt-0.5 h-5 w-5 shrink-0 animate-spin" />}
        <div>
          <p className="font-semibold">{live ? 'Live on the website now.' : 'Published. Updating the website…'}</p>
          <p className="mt-0.5">{live ? <>Changes to {status.what} are visible to visitors. <a href="/" target="_blank" rel="noopener" className="font-semibold underline">Open site</a></> : `Changes to ${status.what} are saved. Visitors will see them in about 1–2 minutes (${secs}s so far).`}</p>
        </div>
        {close}
      </div>
    );
  }
  if (status.kind === 'saved') {
    return (
      <div role="status" className={`${box} border-emerald-200 bg-emerald-50 text-emerald-900`}>
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
        <p><b>Saved</b> {status.what} to the content files on this computer. Restart or rebuild the site to see it.</p>
        {close}
      </div>
    );
  }
  if (status.kind === 'conflict') {
    return (
      <div role="alert" className={`${box} border-amber-200 bg-amber-50 text-amber-900`}>
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
        <div>
          <p className="font-semibold">Not saved: someone else saved first.</p>
          <p className="mt-0.5">{status.message}</p>
          <button onClick={onReload} className="mt-2 rounded-lg bg-amber-600 px-3 py-1.5 font-semibold text-white hover:bg-amber-700">Load latest content</button>
        </div>
      </div>
    );
  }
  if (status.kind === 'error' && !status.message && !Object.keys(errors).length) {
    return (
      <div role="status" className={`${box} border-emerald-200 bg-emerald-50 text-emerald-900`}>
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
        <p>All fixed. Press <b>Save</b> again.</p>
        {close}
      </div>
    );
  }
  const count = Object.keys(errors).length;
  const items = status.message ? [] : Object.entries(errors).slice(0, 8);
  return (
    <div role="alert" className={`${box} border-red-200 bg-red-50 text-red-900`}>
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
      <div className="min-w-0">
        <p className="font-semibold">Not saved. {status.message || `${count} field${count > 1 ? 's need' : ' needs'} fixing (marked in red).`}</p>
        {items.length > 0 && (
          <ul className="mt-2 space-y-1">
            {items.map(([k, msg]) => {
              const [file, path] = k.split(':');
              return (
                <li key={k}>
                  <button onClick={() => onJump(file)} className="text-left underline-offset-2 hover:underline">
                    <b>{LABEL[file]}</b> → {path.replace(/\[(\d+)\]/g, (_, n) => ` #${Number(n) + 1}`).replace(/\./g, ' › ')}: {msg}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {close}
    </div>
  );
}
