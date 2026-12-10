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
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return { html, helmet: helmetContext.helmet };
}
