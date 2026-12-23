export function buildFileUrl(relativePath: string, baseUrl?: string): string {
  if (!relativePath) return relativePath;
  if (relativePath.startsWith('http')) return relativePath;
  
  if (process.env.OVH_AFC_ORIGIN) return process.env.OVH_AFC_ORIGIN + relativePath;

  // If baseUrl is provided, use it
  if (baseUrl) {
    return `${baseUrl}${relativePath}`;
  }
  
  // Fallback to environment-based URL for repository calls
  const port = process.env.PORT || 3001;
  const host = process.env.HOST || 'localhost';
  const protocol = process.env.PROTOCOL || 'http';
  
  return `${protocol}://${host}:${port}${relativePath}`;
}