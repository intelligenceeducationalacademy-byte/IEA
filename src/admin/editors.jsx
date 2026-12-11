import React from 'react';
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react';
import { CHOICES } from '../content/schema';
import { AddBtn, Area, DateInput, Field, Grid, IconBtn, ImageInput, ListEditor, NumberInput, Section, Select, StringList, Text, Toggle, VideoInput } from './fields';
import { slugify, todayISO, uid } from './api';

// field(obj, setObj)('key') -> (value) => setObj({ ...obj, key: value })
const binder = (obj, set) => (k) => (v) => set({ ...obj, [k]: v });
const opts = (list, labels = {}) => list.map((v) => ({ value: v, label: labels[v] || v.charAt(0).toUpperCase() + v.slice(1).replace(/-/g, ' ') }));
const BOLD_HINT = 'Put **two stars** around words to make them bold. Line breaks start a new paragraph.';

function liveBadge(item) {
  if (item.active === false) return { label: 'Hidden', cls: 'bg-gray-200 text-gray-700' };
  if (item.until && item.until < todayISO()) return { label: 'Expired', cls: 'bg-amber-100 text-amber-800' };
  return { label: 'Showing', cls: 'bg-emerald-100 text-emerald-800' };
}
const uniqueId = (base, items) => {
  const ids = new Set(items.map((x) => x.id));
  let id = base || 'item';
  for (let n = 2; ids.has(id); n++) id = `${base}-${n}`.slice(0, 60);
  return id;
};

function SeoFields({ value = {}, onChange, path }) {
  const f = binder(value, onChange);
  return (
    <details className="rounded-xl border border-gray-200 bg-gray-50/60 p-3">
      <summary className="cursor-pointer text-sm font-semibold text-gray-700">Google search settings (optional)</summary>
      <div className="mt-3 space-y-3">
        <Text label="Search title" value={value.title} onChange={f('title')} max={160} path={`${path}.title`} hint="Shown as the blue link in Google. Leave empty to use the page title." />
        <Area label="Search description" value={value.description} onChange={f('description')} max={320} path={`${path}.description`} rows={2} />
        <Text label="Keywords" value={value.keywords} onChange={f('keywords')} max={400} path={`${path}.keywords`} hint="Separate with commas." />
      </div>
    </details>
  );
}

function IdField({ value, onChange, path, title, url, items }) {
  return (
    <Field label="Page address" hint={`Link: ${url(value || '…')} — lowercase letters, numbers and dashes. Changing it breaks old shared links.`}>
      <div className="flex gap-2">
        <div className="min-w-0 flex-1"><Text value={value} onChange={(v) => onChange(v.toLowerCase().replace(/\s+/g, '-'))} max={60} path={path} /></div>
        {title && (
          <button type="button" onClick={() => onChange(uniqueId(slugify(title), items.filter((x) => x.id !== value)))}
            className="shrink-0 rounded-lg border border-gray-300 px-3 text-sm font-medium text-gray-700 hover:bg-gray-50">From title</button>
        )}
      </div>
    </Field>
  );
}

// ======================================================================= NOTICE BOARD
function NoticeFields({ item, set, path, kind }) {
  const f = binder(item, set);
  return (
    <>
      <Toggle label="Show on the website" checked={item.active !== false} onChange={f('active')} hint="Turn off to hide it without deleting." />
      <Text label="Title" value={item.title} onChange={f('title')} max={140} path={`${path}.title`} />
      <Area label="Description" value={item.description} onChange={f('description')} max={kind === 'notice' ? 2000 : 1500} path={`${path}.description`} rows={5} hint="Line breaks are kept as you type them." />
      <ImageInput label="Image" value={item.image} onChange={f('image')} path={`${path}.image`} nameHint="notice" hint="Optional. Photos are shrunk automatically before upload." />
      {item.image && <Text label="Image description (for blind visitors and Google)" value={item.imageAlt} onChange={f('imageAlt')} max={200} path={`${path}.imageAlt`} />}
      <Grid>
        <DateInput label={kind === 'notice' ? 'Date shown' : 'Event date'} value={item.date} onChange={f('date')} path={`${path}.date`} />
        <DateInput label="Hide automatically after" value={item.until} onChange={f('until')} path={`${path}.until`} hint="Leave empty to keep it until you remove it." />
      </Grid>
      <Grid>
        <Text label="Button link" value={item.link} onChange={f('link')} max={600} path={`${path}.link`} placeholder="https://… or /courses/english" hint="Optional." />
        <Text label="Button text" value={item.linkLabel} onChange={f('linkLabel')} max={40} path={`${path}.linkLabel`} placeholder="Learn more" />
      </Grid>
    </>
  );
}

export function NoticesEditor({ data, set }) {
  const f = binder(data, set);
  const popup = data.popup || {};
  const p = binder(popup, f('popup'));
  const blankNotice = (prefix) => () => ({ id: uid(prefix), title: '', description: '', image: '', imageAlt: '', link: '', linkLabel: '', date: todayISO(), until: '', active: true });
  const dupNotice = (it, items) => ({ ...structuredClone(it), id: uniqueId(`${it.id}-copy`.slice(0, 55), items), title: `${it.title} (copy)` });
  return (
    <div className="space-y-6">
      <Section title="Popup window" description="The notice board that opens by itself a few seconds after a visitor arrives.">
        <Toggle label="Open the notice board automatically" checked={popup.enabled !== false} onChange={p('enabled')} hint="When off, visitors can still open it from the menu." />
        <Grid>
          <NumberInput label="Open after (seconds)" value={popup.delaySeconds} onChange={p('delaySeconds')} min={0} max={30} step={0.1} path="popup.delaySeconds" />
          <Text label="Small text above the heading" value={popup.eyebrow} onChange={p('eyebrow')} max={60} path="popup.eyebrow" />
          <Text label="Heading" value={popup.heading} onChange={p('heading')} max={80} path="popup.heading" />
          <Text label="Highlighted heading word(s)" value={popup.highlight} onChange={p('highlight')} max={80} path="popup.highlight" hint="Shown in gold after the heading." />
        </Grid>
        <Area label="Intro text" value={popup.intro} onChange={p('intro')} max={300} path="popup.intro" rows={2} />
      </Section>

      <Section title="Notices" description='The "Notice" tab: announcements with an optional image and button. Newest first.'>
        <ListEditor items={data.notices} onChange={f('notices')} path="notices" addAtTop addLabel="Add notice"
          titleOf={(x) => x.title} badgesOf={(x) => [liveBadge(x), ...(x.image ? [{ label: 'Image' }] : [])]}
          newItem={blankNotice('notice')} duplicate={dupNotice} emptyText="No notices yet. The tab shows “No notices right now”."
          render={(item, setItem, path) => <NoticeFields item={item} set={setItem} path={path} kind="notice" />} />
      </Section>

      <Section title="Recent events" description='The "Recent" tab: short cards about things that just happened.'>
        <ListEditor items={data.recent} onChange={f('recent')} path="recent" addAtTop addLabel="Add recent event"
          titleOf={(x) => x.title} badgesOf={(x) => [liveBadge(x), ...(x.tag ? [{ label: x.tag }] : [])]}
          newItem={() => ({ id: uid('recent'), title: '', tag: '', tone: 'green', icon: 'check', description: '', until: '', active: true })}
          duplicate={dupNotice}
          render={(item, setItem, path) => {
            const r = binder(item, setItem);
            return (
              <>
                <Toggle label="Show on the website" checked={item.active !== false} onChange={r('active')} />
                <Text label="Title" required value={item.title} onChange={r('title')} max={140} path={`${path}.title`} />
                <Grid cols={3}>
                  <Text label="Tag" value={item.tag} onChange={r('tag')} max={30} path={`${path}.tag`} placeholder="Result" />
                  <Select label="Colour" value={item.tone} onChange={r('tone')} options={opts(CHOICES.tone)} path={`${path}.tone`} />
                  <Select label="Icon" value={item.icon} onChange={r('icon')} options={opts(CHOICES.recentIcon, { check: 'Tick', award: 'Award', layers: 'Layers' })} path={`${path}.icon`} />
                </Grid>
                <Area label="Description" value={item.description} onChange={r('description')} max={400} path={`${path}.description`} rows={3} />
                <DateInput label="Hide automatically after" value={item.until} onChange={r('until')} path={`${path}.until`} />
              </>
            );
          }} />
      </Section>

      <Section title="Upcoming" description='The "Upcoming" tab: events that are coming soon.'>
        <ListEditor items={data.upcoming} onChange={f('upcoming')} path="upcoming" addAtTop addLabel="Add upcoming event"
          titleOf={(x) => x.title} badgesOf={(x) => [liveBadge(x)]} newItem={blankNotice('upcoming')} duplicate={dupNotice}
          emptyText="Nothing upcoming. The tab shows “Nothing scheduled yet”."
          render={(item, setItem, path) => <NoticeFields item={item} set={setItem} path={path} kind="upcoming" />} />
      </Section>
    </div>
  );
}

// ======================================================================= EVENTS & ACTIVITIES
const CATEGORY_LABELS = { workshop: 'Workshop', activity: 'Activity / trip', competition: 'Competition', result: 'Result' };
const eventUrl = (e) => (id) => (e.category === 'result' ? `/events/results/${id}` : `/events/${id}`);

function MediaList({ items = [], onChange, path, videos }) {
  const set = (i, v) => onChange(items.map((x, j) => (j === i ? v : x)));
  const move = (i, d) => { const a = [...items]; [a[i], a[i + d]] = [a[i + d], a[i]]; onChange(a); };
  return (
    <Field label="Photo and video gallery" hint="Shown on the event page, one after another.">
      <div className="space-y-3">
        {items.map((m, i) => {
          const mf = binder(m, (v) => set(i, v));
          const p = `${path}[${i}]`;
          return (
            <div key={i} className="rounded-xl border border-gray-200 p-3">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-gray-700">Item {i + 1}</span>
                <div className="flex gap-1">
                  <IconBtn label="Move up" disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp className="h-4 w-4" /></IconBtn>
                  <IconBtn label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)}><ArrowDown className="h-4 w-4" /></IconBtn>
                  <IconBtn label="Delete" danger onClick={() => onChange(items.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></IconBtn>
                </div>
              </div>
              <div className="space-y-3">
                <Grid>
                  <Select label="Type" value={m.type} onChange={(t) => set(i, { ...m, type: t, src: '' })} options={opts(CHOICES.mediaType, { image: 'Photo', video: 'Video' })} path={`${p}.type`} />
                  <Text label="Caption" value={m.title} onChange={mf('title')} max={140} path={`${p}.title`} />
                </Grid>
                {m.type === 'video' ? (
                  <>
                    <VideoInput label="Video" value={m.src} onChange={mf('src')} path={`${p}.src`} siteVideos={videos} />
                    <ImageInput label="Cover picture (optional: Cloudinary videos get one automatically)" value={m.poster} onChange={mf('poster')} path={`${p}.poster`} nameHint="poster" />
                  </>
                ) : (
                  <ImageInput label="Photo" required value={m.src} onChange={mf('src')} path={`${p}.src`} nameHint="gallery" />
                )}
              </div>
            </div>
          );
        })}
        <div className="flex flex-wrap gap-2">
          <AddBtn onClick={() => onChange([...items, { type: 'image', src: '', title: '', poster: '' }])}>Add photo</AddBtn>
          <AddBtn onClick={() => onChange([...items, { type: 'video', src: '', title: '', poster: '' }])}>Add video</AddBtn>
        </div>
      </div>
    </Field>
  );
}

export function EventsEditor({ data, set, videos }) {
  const events = data.events || [];
  const setEvents = (v) => set({ ...data, events: v });
  return (
    <div className="space-y-6">
      <Section title="Events, activities and results"
        description="The home page shows the featured activity first, then up to 4 others in this order, then the featured result. Result cards open the result page.">
        <ListEditor items={events} onChange={setEvents} path="events" addAtTop addLabel="Add event or activity"
          titleOf={(x) => x.title}
          badgesOf={(x) => [{ label: CATEGORY_LABELS[x.category] || x.category, cls: x.category === 'result' ? 'bg-blue-100 text-blue-800' : 'bg-gold/20 text-gold-dark' }, ...(x.featured ? [{ label: 'Featured', cls: 'bg-emerald-100 text-emerald-800' }] : []), ...(x.date ? [{ label: x.date }] : [])]}
          newItem={(items) => ({ id: uniqueId('new-event', items), category: 'activity', title: '', pageTitle: '', subtitle: '', date: todayISO(), dateLabel: '', location: '', audience: '', image: '', featured: false, summary: '', aboutTitle: '', body: [], media: [], ctaTitle: '', ctaText: '', seo: { title: '', description: '', keywords: '' } })}
          duplicate={(it, items) => ({ ...structuredClone(it), id: uniqueId(`${it.id}-copy`.slice(0, 55), items), title: `${it.title} (copy)`, featured: false })}
          render={(e, setE, path) => {
            const f = binder(e, setE);
            const isResult = e.category === 'result';
            return (
              <>
                <Grid>
                  <Text label="Title" required value={e.title} onChange={f('title')} max={140} path={`${path}.title`} />
                  <Select label="Type" value={e.category} onChange={f('category')} options={opts(CHOICES.eventCategory, CATEGORY_LABELS)} path={`${path}.category`} />
                </Grid>
                <IdField value={e.id} onChange={f('id')} path={`${path}.id`} title={e.title} url={eventUrl(e)} items={events} />
                <Toggle label="Featured" checked={!!e.featured} onChange={f('featured')} hint={isResult ? 'The featured result is shown last on the home page.' : 'The featured activity is shown first and large on the home page.'} />
                <Grid>
                  <DateInput label="Date" required value={e.date} onChange={f('date')} path={`${path}.date`} hint="Used for sorting and shown on the card." />
                  <Text label="Date as shown (optional)" value={e.dateLabel} onChange={f('dateLabel')} max={40} path={`${path}.dateLabel`} placeholder="e.g. September 2025" />
                </Grid>
                {!isResult && (
                  <Grid>
                    <Text label="Location" value={e.location} onChange={f('location')} max={140} path={`${path}.location`} />
                    <Text label="Who took part" value={e.audience} onChange={f('audience')} max={140} path={`${path}.audience`} />
                  </Grid>
                )}
                <ImageInput label={isResult ? 'Result picture' : 'Cover photo'} required value={e.image} onChange={f('image')} path={`${path}.image`} nameHint={e.id} />
                <Area label="Short summary" value={e.summary} onChange={f('summary')} max={500} path={`${path}.summary`} rows={3} hint={isResult ? 'Shown on the result page.' : 'Shown on the home page card.'} />
                {!isResult && (
                  <>
                    <div className="rounded-xl bg-gray-50 p-3 text-sm font-semibold text-gray-700">Event page</div>
                    <Grid>
                      <Text label="Page heading (optional)" value={e.pageTitle} onChange={f('pageTitle')} max={140} path={`${path}.pageTitle`} hint="Leave empty to use the title." />
                      <Text label="Line under the heading" value={e.subtitle} onChange={f('subtitle')} max={140} path={`${path}.subtitle`} />
                    </Grid>
                    <Text label='"About" heading' value={e.aboutTitle} onChange={f('aboutTitle')} max={80} path={`${path}.aboutTitle`} placeholder="About The Event" />
                    <StringList label="Paragraphs" items={e.body} onChange={f('body')} multiline max={4000} path={`${path}.body`} addLabel="Add paragraph" hint={BOLD_HINT} rows={4} />
                    <MediaList items={e.media} onChange={f('media')} path={`${path}.media`} videos={videos} />
                    <Grid>
                      <Text label="Side box heading" value={e.ctaTitle} onChange={f('ctaTitle')} max={80} path={`${path}.ctaTitle`} placeholder="Want to Join?" />
                      <Area label="Side box text" value={e.ctaText} onChange={f('ctaText')} max={500} path={`${path}.ctaText`} rows={2} />
                    </Grid>
                    <SeoFields value={e.seo} onChange={f('seo')} path={`${path}.seo`} />
                  </>
                )}
              </>
            );
          }} />
      </Section>
    </div>
  );
}

// ======================================================================= RESULTS
function PositionsTable({ rows = [], onChange, path }) {
  const set = (i, k, v) => onChange(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  const move = (i, d) => { const a = [...rows]; [a[i], a[i + d]] = [a[i + d], a[i]]; onChange(a); };
  return (
    <Field label="Top positions">
      <div className="space-y-2">
        {rows.length > 0 && (
          <div className="hidden grid-cols-[5rem_1fr_1fr_7.5rem] gap-2 px-1 text-xs font-semibold uppercase tracking-wide text-gray-500 sm:grid">
            <span>Position</span><span>Roll no.</span><span>Marks</span><span />
          </div>
        )}
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[4.5rem_1fr_1fr] items-start gap-2 rounded-lg bg-gray-50 p-2 sm:grid-cols-[5rem_1fr_1fr_7.5rem] sm:bg-transparent sm:p-0">
            <NumberInput value={r.position} onChange={(v) => set(i, 'position', v)} min={1} max={999} path={`${path}[${i}].position`} />
            <Text value={r.rollNo} onChange={(v) => set(i, 'rollNo', v)} max={30} path={`${path}[${i}].rollNo`} placeholder="Roll no." />
            <Text value={r.marks} onChange={(v) => set(i, 'marks', v)} max={30} path={`${path}[${i}].marks`} placeholder="e.g. 520/550" />
            <div className="col-span-3 flex justify-end gap-1 sm:col-span-1 sm:justify-start">
              <IconBtn label="Move up" disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp className="h-4 w-4" /></IconBtn>
              <IconBtn label="Move down" disabled={i === rows.length - 1} onClick={() => move(i, 1)}><ArrowDown className="h-4 w-4" /></IconBtn>
              <IconBtn label="Delete row" danger onClick={() => onChange(rows.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></IconBtn>
            </div>
          </div>
        ))}
        <AddBtn onClick={() => onChange([...rows, { position: rows.length + 1, rollNo: '', marks: '' }])}>Add position</AddBtn>
      </div>
    </Field>
  );
}

export function ResultsEditor({ data, set }) {
  const results = data.results || [];
  return (
    <div className="space-y-6">
      <Section title="Board results" description="The results section on the home page. Visitors pick a year; the newest year opens first.">
        <ListEditor items={results} onChange={(v) => set({ ...data, results: v })} path="results" addAtTop addLabel="Add result"
          titleOf={(x) => [x.year, x.examBoard, x.class].filter(Boolean).join(' · ')}
          badgesOf={(x) => [{ label: `${(x.topPositions || []).length} positions` }]}
          newItem={(items) => ({ id: uniqueId(`${new Date().getFullYear()}-result`, items), year: String(new Date().getFullYear()), examBoard: 'FBISE', class: '', description: '', topPositions: [] })}
          duplicate={(it, items) => ({ ...structuredClone(it), id: uniqueId(`${it.id}-copy`.slice(0, 55), items) })}
          render={(r, setR, path) => {
            const f = binder(r, setR);
            return (
              <>
                <Grid cols={3}>
                  <Text label="Year" required value={r.year} onChange={f('year')} max={20} path={`${path}.year`} placeholder="2026" />
                  <Text label="Board" value={r.examBoard} onChange={f('examBoard')} max={40} path={`${path}.examBoard`} placeholder="FBISE" />
                  <Text label="Class" required value={r.class} onChange={f('class')} max={60} path={`${path}.class`} placeholder="SSC 1" />
                </Grid>
                <Text label="Description" value={r.description} onChange={f('description')} max={200} path={`${path}.description`} />
                <Text label="Internal id" value={r.id} onChange={(v) => f('id')(v.toLowerCase().replace(/\s+/g, '-'))} max={60} path={`${path}.id`} hint="Only used to tell results apart. Lowercase letters, numbers and dashes." />
                <PositionsTable rows={r.topPositions} onChange={f('topPositions')} path={`${path}.topPositions`} />
              </>
            );
          }} />
      </Section>
    </div>
  );
}

// ======================================================================= COURSES
function ModuleGroups({ groups = [], onChange, path }) {
  return (
    <Field label="Modules" hint="Group modules under headings (e.g. Beginner, Advanced). One group with no heading is fine too.">
      <ListEditor items={groups} onChange={onChange} path={path} addLabel="Add module group"
        titleOf={(g) => g.title || `${(g.items || []).length} modules`}
        newItem={() => ({ title: '', items: [{ title: '', desc: '' }] })}
        render={(g, setG, gp) => {
          const items = g.items || [];
          const setItems = (v) => setG({ ...g, items: v });
          const move = (i, d) => { const a = [...items]; [a[i], a[i + d]] = [a[i + d], a[i]]; setItems(a); };
          return (
            <>
              <Text label="Group heading (optional)" value={g.title} onChange={(v) => setG({ ...g, title: v })} max={140} path={`${gp}.title`} />
              <div className="space-y-2">
                {items.map((m, i) => (
                  <div key={i} className="flex gap-2 rounded-lg bg-gray-50 p-2">
                    <div className="min-w-0 flex-1 space-y-2">
                      <Text value={m.title} onChange={(v) => setItems(items.map((x, j) => (j === i ? { ...x, title: v } : x)))} max={140} path={`${gp}.items[${i}].title`} placeholder="Module name" />
                      <Text value={m.desc} onChange={(v) => setItems(items.map((x, j) => (j === i ? { ...x, desc: v } : x)))} max={300} path={`${gp}.items[${i}].desc`} placeholder="One-line description" />
                    </div>
                    <div className="flex shrink-0 flex-col gap-1">
                      <IconBtn label="Move up" disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp className="h-4 w-4" /></IconBtn>
                      <IconBtn label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)}><ArrowDown className="h-4 w-4" /></IconBtn>
                      <IconBtn label="Delete module" danger onClick={() => setItems(items.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></IconBtn>
                    </div>
                  </div>
                ))}
                <AddBtn onClick={() => setItems([...items, { title: '', desc: '' }])}>Add module</AddBtn>
              </div>
            </>
          );
        }} />
    </Field>
  );
}

export function CoursesEditor({ data, set }) {
  const courses = data.courses || [];
  return (
    <div className="space-y-6">
      <Section title="Courses" description="Each course gets its own page and a card in the Academics section, in this order.">
        <ListEditor items={courses} onChange={(v) => set({ ...data, courses: v })} path="courses" addLabel="Add course"
          titleOf={(x) => x.name} badgesOf={(x) => [{ label: `/courses/${x.id}` }]}
          newItem={(items) => ({ id: uniqueId('new-course', items), name: '', tagline: '', icon: 'book-open', image: '', intro: [''], moduleGroups: [{ title: '', items: [{ title: '', desc: '' }] }], whoCanJoin: '', benefits: [], quote: '', enrollText: 'Enroll Now', level: '', teaches: '', seo: { title: '', description: '', keywords: '' } })}
          duplicate={(it, items) => ({ ...structuredClone(it), id: uniqueId(`${it.id}-copy`.slice(0, 55), items), name: `${it.name} (copy)` })}
          render={(c, setC, path) => {
            const f = binder(c, setC);
            return (
              <>
                <Grid>
                  <Text label="Course name" required value={c.name} onChange={f('name')} max={140} path={`${path}.name`} />
                  <Select label="Icon" value={c.icon} onChange={f('icon')} options={opts(CHOICES.courseIcon)} path={`${path}.icon`} />
                </Grid>
                <IdField value={c.id} onChange={f('id')} path={`${path}.id`} title={c.name} url={(id) => `/courses/${id}`} items={courses} />
                <Text label="Tagline" required value={c.tagline} onChange={f('tagline')} max={140} path={`${path}.tagline`} hint="One line under the name, on the card and the page." />
                <ImageInput label="Course photo" value={c.image} onChange={f('image')} path={`${path}.image`} nameHint={c.id} />
                <Grid>
                  <Text label="Level" value={c.level} onChange={f('level')} max={80} path={`${path}.level`} placeholder="Beginner to Advanced" />
                  <Text label="What it teaches (for Google)" value={c.teaches} onChange={f('teaches')} max={300} path={`${path}.teaches`} />
                </Grid>
                <StringList label="Introduction" items={c.intro} onChange={f('intro')} multiline max={3000} path={`${path}.intro`} addLabel="Add paragraph" hint={BOLD_HINT} rows={4} />
                <ModuleGroups groups={c.moduleGroups} onChange={f('moduleGroups')} path={`${path}.moduleGroups`} />
                <Area label="Who can join" value={c.whoCanJoin} onChange={f('whoCanJoin')} max={600} path={`${path}.whoCanJoin`} rows={2} />
                <StringList label="Benefits" items={c.benefits} onChange={f('benefits')} max={300} path={`${path}.benefits`} addLabel="Add benefit" />
                <Area label="Quote" value={c.quote} onChange={f('quote')} max={600} path={`${path}.quote`} rows={2} />
                <Text label="Enroll button text" value={c.enrollText} onChange={f('enrollText')} max={40} path={`${path}.enrollText`} placeholder="Enroll Now" />
                <SeoFields value={c.seo} onChange={f('seo')} path={`${path}.seo`} />
              </>
            );
          }} />
      </Section>
    </div>
  );
}

// ======================================================================= ABOUT
export function AboutEditor({ data, set }) {
  const f = binder(data, set);
  const founder = data.founder || {};
  const ff = binder(founder, f('founder'));
  return (
    <div className="space-y-6">
      <Section title="Our story" description="The About section on the home page.">
        <ImageInput label="About photo" value={data.image} onChange={f('image')} path="image" nameHint="about" />
        <Area label="Success story" value={data.successStory} onChange={f('successStory')} max={4000} path="successStory" rows={5} />
        <Field label='"Read more" parts' hint="Shown when a visitor taps Read more.">
          <ListEditor items={data.expandedSuccessStory} onChange={f('expandedSuccessStory')} path="expandedSuccessStory" addLabel="Add part"
            titleOf={(x) => x.title} newItem={() => ({ title: '', content: '' })}
            render={(x, setX, p) => (
              <>
                <Text label="Heading" required value={x.title} onChange={(v) => setX({ ...x, title: v })} max={140} path={`${p}.title`} />
                <Area label="Text" value={x.content} onChange={(v) => setX({ ...x, content: v })} max={1500} path={`${p}.content`} rows={4} />
              </>
            )} />
        </Field>
      </Section>
      <Section title="Vision, mission and values">
        <Area label="Vision" value={data.vision} onChange={f('vision')} max={3000} path="vision" rows={4} />
        <Area label="Mission" value={data.mission} onChange={f('mission')} max={3000} path="mission" rows={4} />
        <StringList label="Core values" items={data.coreValues} onChange={f('coreValues')} multiline max={600} path="coreValues" addLabel="Add value" rows={2} />
      </Section>
      <Section title="Founder">
        <Grid>
          <Text label="Name" value={founder.name} onChange={ff('name')} max={120} path="founder.name" />
          <Text label="Title" value={founder.title} onChange={ff('title')} max={120} path="founder.title" />
        </Grid>
        <ImageInput label="Photo" value={founder.photo} onChange={ff('photo')} path="founder.photo" nameHint="founder" />
        <Area label="Message" value={founder.message} onChange={ff('message')} max={5000} path="founder.message" rows={6} />
        <Area label="Short bio" value={founder.bio} onChange={ff('bio')} max={2000} path="founder.bio" rows={3} />
      </Section>
    </div>
  );
}

// ======================================================================= SITE INFO
export function SiteEditor({ data, set }) {
  const f = binder(data, set);
  const social = data.socialLinks || {};
  const sf = binder(social, f('socialLinks'));
  const stats = data.stats || {};
  const st = binder(stats, f('stats'));
  return (
    <div className="space-y-6">
      <Section title="Academy details" description="Used in the header, footer, contact section and Google results.">
        <Grid>
          <Text label="Academy name" required value={data.name} onChange={f('name')} max={120} path="name" />
          <Text label="Tagline" required value={data.tagline} onChange={f('tagline')} max={120} path="tagline" />
        </Grid>
        <Area label="Short description" value={data.description} onChange={f('description')} max={500} path="description" rows={3} />
        <Grid>
          <Text label="Phone" required value={data.phone} onChange={f('phone')} max={40} path="phone" placeholder="+92 3xx xxxxxxx" />
          <Text label="Address" value={data.address} onChange={f('address')} max={200} path="address" />
        </Grid>
        <Text label="Map location" value={data.mapLocation} onChange={f('mapLocation')} max={60} path="mapLocation" placeholder="33.59566, 73.01268"
          hint="Used by the “Open in Google Maps” button. In Google Maps, right-click the academy’s spot and click the numbers at the top to copy them, then paste here." />
      </Section>
      <Section title="Social links and WhatsApp">
        <Grid>
          <Text label="Facebook page" value={social.facebook} onChange={sf('facebook')} max={400} path="socialLinks.facebook" placeholder="https://facebook.com/…" />
          <Text label="TikTok" value={social.tiktok} onChange={sf('tiktok')} max={400} path="socialLinks.tiktok" placeholder="https://tiktok.com/@…" />
        </Grid>
        <Text label="WhatsApp link" required value={social.whatsapp} onChange={sf('whatsapp')} max={400} path="socialLinks.whatsapp" placeholder="https://wa.me/923xxxxxxxxx" hint="Format: https://wa.me/ followed by the number with country code, no + or spaces." />
        <Area label="Ready-made WhatsApp message" value={data.whatsappMsg} onChange={f('whatsappMsg')} max={300} path="whatsappMsg" rows={2} hint="Filled in when a visitor taps a WhatsApp button." />
      </Section>
      <Section title="Numbers" description="The counters on the home page.">
        <Grid cols={4}>
          <Text label="Result" value={stats.resultPercentage} onChange={st('resultPercentage')} max={12} path="stats.resultPercentage" placeholder="100%" />
          <Text label="Top positions" value={stats.topPositions} onChange={st('topPositions')} max={12} path="stats.topPositions" placeholder="15+" />
          <Text label="Years of excellence" value={stats.yearsOfExcellence} onChange={st('yearsOfExcellence')} max={12} path="stats.yearsOfExcellence" />
          <Text label="Alumni" value={stats.totalStudents} onChange={st('totalStudents')} max={12} path="stats.totalStudents" />
        </Grid>
      </Section>
    </div>
  );
}
