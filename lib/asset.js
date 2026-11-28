/**
 * Prefix a /public path with the deployment base path.
 * next/image and plain URLs to /public files don't get basePath automatically.
 */
export function asset(path) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`;
}
