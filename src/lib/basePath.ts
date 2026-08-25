export function getAssetPath(path: string): string {
  if (!path) return '';
  // If URL is an external link (http/https/data), return as is
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }

  const cleanPath = path.startsWith('/') ? path.substring(1) : path;

  // 1. Explicit env var override if set
  if (process.env.NEXT_PUBLIC_BASE_PATH !== undefined) {
    const bp = process.env.NEXT_PUBLIC_BASE_PATH;
    return bp ? `${bp}/${cleanPath}` : `/${cleanPath}`;
  }

  // 2. Production build fallback for GitHub Pages repository /uaia
  if (process.env.NODE_ENV === 'production') {
    return `/uaia/${cleanPath}`;
  }

  // 3. Local dev fallback
  return `/${cleanPath}`;
}
