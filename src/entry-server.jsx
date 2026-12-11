// Build-time renderer: turns each page into ready-made HTML (see scripts/prerender.mjs).
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';

export { courses, coursePath } from './data/courses';
export { events, eventPath } from './data/events';

export async function render(url) {
  const helmetContext = {};
  const { prelude } = await prerenderToNodeStream(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
    // Put every finished section straight into the page, in order. Otherwise React moves big sections
    // to the end and adds small inline scripts to put them back, which the site's security rules
    // (script-src 'self') block, so the browser would throw that HTML away and draw it again.
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return { html, helmet: helmetContext.helmet };
}
