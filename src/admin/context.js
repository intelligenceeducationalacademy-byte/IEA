import { createContext, useContext } from 'react';

// Shared state for all editors: image previews for new uploads, the upload list, and field errors.
export const AdminCtx = createContext(null);
// Which content file the fields below belong to (for matching error paths).
export const FileCtx = createContext('');

export const useAdmin = () => useContext(AdminCtx);

export function useError(path) {
  const { errors } = useAdmin();
  const file = useContext(FileCtx);
  return path ? errors[`${file}:${path}`] : undefined;
}

export function useHasErrorUnder(prefix) {
  const { errors } = useAdmin();
  const file = useContext(FileCtx);
  const key = `${file}:${prefix}`;
  return Object.keys(errors).some((k) => k === key || k.startsWith(`${key}.`) || k.startsWith(`${key}[`));
}
