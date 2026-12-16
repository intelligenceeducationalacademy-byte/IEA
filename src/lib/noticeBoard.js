// Lets the menu open the notice board popup (src/components/AnnouncementPopup.jsx), which loads on its own.
// If the popup has not loaded yet when the button is pressed, it opens as soon as it does.
const EVENT = 'iea:open-notices';
let pending = false;

export function openNoticeBoard() {
  pending = true;
  window.dispatchEvent(new Event(EVENT));
}

// Used by the popup: calls `open` now if the button was already pressed, and on every later press.
export function onNoticeBoardOpen(open) {
  const handler = () => { pending = false; open(); };
  if (pending) handler();
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}
