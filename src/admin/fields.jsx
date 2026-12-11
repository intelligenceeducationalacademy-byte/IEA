import React, { useId, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, Copy, ImagePlus, Loader2, Plus, Trash2, X, AlertCircle } from 'lucide-react';
import { api, prepareImage, uploadVideo, VIDEO_MAX_MB } from './api';
import { useAdmin, useError, useHasErrorUnder } from './context';

const inputCls = (err) =>
  `w-full rounded-lg border bg-white px-3 py-2 text-[15px] text-gray-900 shadow-sm outline-none transition focus:ring-2 ${
    err ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-gray-300 focus:border-navy focus:ring-navy/15'
  }`;

export function Field({ label, hint, error, count, max, children, htmlFor, className = '' }) {
  return (
    <div className={className}>
      {label && (
        <div className="mb-1 flex items-baseline justify-between gap-2">
          <label htmlFor={htmlFor} className="text-sm font-semibold text-gray-800">{label}</label>
          {max ? <span className={`text-xs tabular-nums ${count > max ? 'text-red-600' : 'text-gray-400'}`}>{count}/{max}</span> : null}
        </div>
      )}
      {children}
      {error ? (
        <p className="mt-1 flex items-center gap-1 text-sm text-red-600"><AlertCircle className="h-3.5 w-3.5 shrink-0" />{error}</p>
      ) : hint ? (
        <p className="mt-1 text-xs text-gray-500">{hint}</p>
      ) : null}
    </div>
  );
}

export function Text({ label, value, onChange, max, hint, placeholder, path, type = 'text', className, required }) {
  const id = useId();
  const error = useError(path);
  const v = value ?? '';
  return (
    <Field label={label && `${label}${required ? ' *' : ''}`} hint={hint} error={error} count={String(v).length} max={max} htmlFor={id} className={className}>
      <input id={id} type={type} value={v} placeholder={placeholder} maxLength={max ? max + 50 : undefined}
        onChange={(e) => onChange(e.target.value)} className={inputCls(error)} />
    </Field>
  );
}

export function Area({ label, value, onChange, max, hint, placeholder, path, rows = 4, className, required }) {
  const id = useId();
  const error = useError(path);
  const v = value ?? '';
  return (
    <Field label={label && `${label}${required ? ' *' : ''}`} hint={hint} error={error} count={v.length} max={max} htmlFor={id} className={className}>
      <textarea id={id} rows={rows} value={v} placeholder={placeholder} onChange={(e) => onChange(e.target.value)}
        className={`${inputCls(error)} resize-y leading-relaxed`} />
    </Field>
  );
}

export function DateInput({ label, value, onChange, hint, path, className, required }) {
  const id = useId();
  const error = useError(path);
  return (
    <Field label={label && `${label}${required ? ' *' : ''}`} hint={hint} error={error} htmlFor={id} className={className}>
      <div className="flex gap-2">
        <input id={id} type="date" value={value || ''} onChange={(e) => onChange(e.target.value)} className={inputCls(error)} />
        {value && !required ? (
          <button type="button" onClick={() => onChange('')} className="rounded-lg border border-gray-300 px-2 text-gray-500 hover:bg-gray-50" aria-label={`Clear ${label}`}>
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>
    </Field>
  );
}

export function NumberInput({ label, value, onChange, min, max, step, hint, path, className }) {
  const id = useId();
  const error = useError(path);
  return (
    <Field label={label} hint={hint} error={error} htmlFor={id} className={className}>
      <input id={id} type="number" min={min} max={max} step={step} value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))} className={inputCls(error)} />
    </Field>
  );
}

export function Select({ label, value, onChange, options, hint, path, className }) {
  const id = useId();
  const error = useError(path);
  return (
    <Field label={label} hint={hint} error={error} htmlFor={id} className={className}>
      <select id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value)} className={inputCls(error)}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Field>
  );
}

export function Toggle({ label, checked, onChange, hint }) {
  const id = useId();
  return (
    <div className="flex items-start gap-3">
      <button id={id} type="button" role="switch" aria-checked={!!checked} onClick={() => onChange(!checked)}
        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${checked ? 'bg-emerald-600' : 'bg-gray-300'}`}>
        <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition ${checked ? 'translate-x-5' : 'translate-x-0.5'}`} />
      </button>
      <label htmlFor={id} className="cursor-pointer">
        <span className="block text-sm font-semibold text-gray-800">{label}</span>
        {hint && <span className="block text-xs text-gray-500">{hint}</span>}
      </label>
    </div>
  );
}

export function Grid({ children, cols = 2 }) {
  return <div className={`grid gap-4 ${cols === 3 ? 'sm:grid-cols-3' : cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2'}`}>{children}</div>;
}

export function Section({ title, description, children, actions }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-navy">{title}</h2>
          {description && <p className="mt-0.5 text-sm text-gray-500">{description}</p>}
        </div>
        {actions}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

// ---- image picker: shrinks the photo, uploads it, shows a preview -------------------------
export function ImageInput({ label, value, onChange, hint, path, required, nameHint = 'image' }) {
  const { previews, addUpload } = useAdmin();
  const error = useError(path);
  const input = useRef(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  const [showUrl, setShowUrl] = useState(false);
  const src = value ? previews[value] || value : '';

  async function pick(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setProblem('');
    try {
      const img = await prepareImage(file);
      const base = (file.name.replace(/\.[^.]+$/, '') || nameHint).slice(0, 40);
      const res = await api.upload(`${base}.webp`, img.base64);
      addUpload({ path: res.path, ref: res.ref, url: URL.createObjectURL(img.blob) });
      onChange(res.path);
    } catch (err) {
      setProblem(err.message || 'Upload failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Field label={label && `${label}${required ? ' *' : ''}`} hint={hint} error={error || problem}>
      <div className={`flex flex-col gap-3 rounded-xl border border-dashed p-3 sm:flex-row sm:items-center ${error ? 'border-red-400' : 'border-gray-300'}`}>
        <div className="flex h-28 w-full shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100 sm:w-40">
          {src ? <img src={src} alt="" className="h-full w-full object-cover" /> : <ImagePlus className="h-8 w-8 text-gray-400" />}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={busy} onClick={() => input.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3 py-2 text-sm font-semibold text-white hover:bg-navy-light disabled:opacity-60">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
              {busy ? 'Uploading…' : value ? 'Replace image' : 'Upload image'}
            </button>
            {value && !required && (
              <button type="button" onClick={() => onChange('')} className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">Remove</button>
            )}
            <button type="button" onClick={() => setShowUrl((s) => !s)} className="px-1 text-xs font-medium text-gray-500 underline-offset-2 hover:underline">
              {showUrl ? 'Hide link' : 'Use a link instead'}
            </button>
          </div>
          {showUrl && (
            <input value={value || ''} onChange={(e) => onChange(e.target.value.trim())} placeholder="https://… or /uploads/…" className={inputCls(error)} aria-label={`${label} link`} />
          )}
          {!showUrl && value && <p className="truncate text-xs text-gray-500" title={value}>{value}</p>}
          <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={pick} />
        </div>
      </div>
    </Field>
  );
}

// ---- video picker: uploads to Cloudinary, or picks a video already on the site ------------
export function VideoInput({ label, value, onChange, path, siteVideos = [] }) {
  const error = useError(path);
  const input = useRef(null);
  const [progress, setProgress] = useState(null);
  const [problem, setProblem] = useState('');
  const [showUrl, setShowUrl] = useState(false);
  const busy = progress !== null;

  async function pick(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setProblem('');
    setProgress(0);
    try {
      onChange(await uploadVideo(file, setProgress));
    } catch (err) {
      setProblem(err.message || 'Upload failed');
    } finally {
      setProgress(null);
    }
  }

  const options = [{ value: '', label: 'Or choose a video already on the site…' }, ...siteVideos.map((v) => ({ value: v, label: v.replace('/uploads/videos/', '') }))];
  return (
    <Field label={label} error={error || problem} hint={`MP4, MOV or WebM up to ${VIDEO_MAX_MB} MB. It is stored on Cloudinary and only downloads when a visitor taps play.`}>
      <div className={`space-y-2 rounded-xl border border-dashed p-3 ${error ? 'border-red-400' : 'border-gray-300'}`}>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" disabled={busy} onClick={() => input.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3 py-2 text-sm font-semibold text-white hover:bg-navy-light disabled:opacity-60">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
            {busy ? `Uploading… ${progress}%` : value ? 'Replace video' : 'Upload video'}
          </button>
          <button type="button" onClick={() => setShowUrl((s) => !s)} className="px-1 text-xs font-medium text-gray-500 underline-offset-2 hover:underline">
            {showUrl ? 'Hide link' : 'Paste a Cloudinary link'}
          </button>
          <input ref={input} type="file" accept="video/mp4,video/quicktime,video/webm" className="hidden" onChange={pick} />
        </div>
        {busy && (
          <div className="h-2 overflow-hidden rounded-full bg-gray-200" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full bg-emerald-600 transition-all" style={{ width: `${progress}%` }} />
          </div>
        )}
        {siteVideos.length > 0 && (
          <select value={siteVideos.includes(value) ? value : ''} onChange={(e) => e.target.value && onChange(e.target.value)} className={inputCls(false)} aria-label="Videos already on the site">
            {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        )}
        {showUrl && <input value={value || ''} onChange={(e) => onChange(e.target.value.trim())} placeholder="https://res.cloudinary.com/…/video/upload/….mp4" className={inputCls(error)} aria-label={`${label} link`} />}
        {value && !showUrl && <p className="truncate text-xs text-gray-500" title={value}>{value}</p>}
      </div>
    </Field>
  );
}

// ---- list of plain texts (paragraphs, benefits, values) ----------------------------------
export function StringList({ label, items = [], onChange, multiline, max, path, addLabel = 'Add', hint, rows = 3 }) {
  const set = (i, v) => onChange(items.map((x, j) => (j === i ? v : x)));
  const move = (i, d) => { const a = [...items]; [a[i], a[i + d]] = [a[i + d], a[i]]; onChange(a); };
  return (
    <Field label={label} hint={hint}>
      <div className="space-y-2">
        {items.map((v, i) => (
          <div key={i} className="flex gap-2">
            <div className="min-w-0 flex-1">
              {multiline
                ? <Area value={v} onChange={(x) => set(i, x)} max={max} path={`${path}[${i}]`} rows={rows} />
                : <Text value={v} onChange={(x) => set(i, x)} max={max} path={`${path}[${i}]`} />}
            </div>
            <div className={`flex shrink-0 gap-1 ${multiline ? "flex-col" : "items-start"}`}>
              <IconBtn label="Move up" disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp className="h-4 w-4" /></IconBtn>
              <IconBtn label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)}><ArrowDown className="h-4 w-4" /></IconBtn>
              <IconBtn label="Delete" danger onClick={() => onChange(items.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></IconBtn>
            </div>
          </div>
        ))}
        <AddBtn onClick={() => onChange([...items, ''])}>{addLabel}</AddBtn>
      </div>
    </Field>
  );
}

export function IconBtn({ label, onClick, disabled, danger, children }) {
  return (
    <button type="button" title={label} aria-label={label} disabled={disabled} onClick={onClick}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition disabled:cursor-not-allowed disabled:opacity-30 ${
        danger ? 'border-red-200 text-red-600 hover:bg-red-50' : 'border-gray-200 text-gray-600 hover:bg-gray-100'
      }`}>
      {children}
    </button>
  );
}

export function AddBtn({ onClick, children }) {
  return (
    <button type="button" onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-navy/40 px-3 py-2 text-sm font-semibold text-navy hover:bg-navy/5">
      <Plus className="h-4 w-4" />{children}
    </button>
  );
}

let keyCounter = 0;
const nextKey = () => `k${++keyCounter}`;

// ---- list of records (notices, events, courses…) with open/close cards --------------------
export function ListEditor({ items = [], onChange, path, titleOf, badgesOf, newItem, duplicate, render, addLabel = 'Add', emptyText = 'Nothing here yet.', deleteWhat = 'this item', addAtTop }) {
  const [open, setOpen] = useState(() => new Set());
  const [keys] = useState(() => new WeakMap()); // stable card identity across edits and moves

  const keyOf = (item) => { if (!keys.has(item)) keys.set(item, nextKey()); return keys.get(item); };
  const setItem = (i, v) => {
    keys.set(v, keyOf(items[i]));
    onChange(items.map((x, j) => (j === i ? v : x)));
  };
  const toggle = (k) => setOpen((s) => {
    const n = new Set(s);
    if (n.has(k)) n.delete(k); else n.add(k);
    return n;
  });
  const move = (i, d) => { const a = [...items]; [a[i], a[i + d]] = [a[i + d], a[i]]; onChange(a); };
  const add = () => {
    const item = newItem(items);
    setOpen((s) => new Set(s).add(keyOf(item)));
    onChange(addAtTop ? [item, ...items] : [...items, item]);
  };
  const dup = (i) => {
    const copy = duplicate ? duplicate(items[i], items) : structuredClone(items[i]);
    setOpen((s) => new Set(s).add(keyOf(copy)));
    const a = [...items]; a.splice(i + 1, 0, copy); onChange(a);
  };
  const del = (i) => {
    if (!window.confirm(`Delete ${titleOf(items[i]) ? `"${titleOf(items[i])}"` : deleteWhat}? You can still undo it by not saving.`)) return;
    onChange(items.filter((_, j) => j !== i));
  };

  return (
    <div className="space-y-3">
      {addAtTop && <AddBtn onClick={add}>{addLabel}</AddBtn>}
      {!items.length && <p className="rounded-xl bg-gray-50 px-4 py-6 text-center text-sm text-gray-500">{emptyText}</p>}
      {items.map((item, i) => {
        const k = keyOf(item);
        return (
          <ListCard key={k} path={`${path}[${i}]`} isOpen={open.has(k)} onToggle={() => toggle(k)}
            title={titleOf(item) || '(untitled)'} badges={badgesOf?.(item) || []}
            first={i === 0} last={i === items.length - 1}
            onUp={() => move(i, -1)} onDown={() => move(i, 1)} onDup={() => dup(i)} onDel={() => del(i)}>
            {render(item, (v) => setItem(i, v), `${path}[${i}]`, i)}
          </ListCard>
        );
      })}
      {!addAtTop && <AddBtn onClick={add}>{addLabel}</AddBtn>}
    </div>
  );
}

function ListCard({ path, isOpen, onToggle, title, badges, first, last, onUp, onDown, onDup, onDel, children }) {
  const hasErr = useHasErrorUnder(path);
  const show = isOpen || hasErr;
  return (
    <div className={`rounded-xl border bg-white ${hasErr ? 'border-red-300' : 'border-gray-200'}`}>
      <div className="flex items-center gap-2 px-3 py-2">
        <button type="button" onClick={onToggle} aria-expanded={show} className="flex min-w-0 flex-1 items-center gap-2 py-1 text-left">
          <ChevronDown className={`h-4 w-4 shrink-0 text-gray-500 transition ${show ? 'rotate-180' : ''}`} />
          <span className="truncate font-semibold text-gray-900">{title}</span>
          {hasErr && <span className="shrink-0 rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-semibold text-red-700">Needs fixing</span>}
          {badges.map((b) => (
            <span key={b.label} className={`hidden shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold sm:inline ${b.cls || 'bg-gray-100 text-gray-600'}`}>{b.label}</span>
          ))}
        </button>
        <div className="flex shrink-0 gap-1">
          <IconBtn label="Move up" disabled={first} onClick={onUp}><ArrowUp className="h-4 w-4" /></IconBtn>
          <IconBtn label="Move down" disabled={last} onClick={onDown}><ArrowDown className="h-4 w-4" /></IconBtn>
          <IconBtn label="Duplicate" onClick={onDup}><Copy className="h-4 w-4" /></IconBtn>
          <IconBtn label="Delete" danger onClick={onDel}><Trash2 className="h-4 w-4" /></IconBtn>
        </div>
      </div>
      {show && <div className="space-y-4 border-t border-gray-100 p-3 sm:p-4">{children}</div>}
    </div>
  );
}
