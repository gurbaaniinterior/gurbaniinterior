// Public derivative references only. Replace these bases and source dimensions as one set.
export const imageAssets = [
  { base: '/media/sample-0-', width: 1800, height: 1350 },
  { base: '/media/sample-1-', width: 1800, height: 1200 },
  { base: '/media/sample-2-', width: 1800, height: 1200 },
  { base: '/media/sample-3-', width: 1800, height: 2400 },
];
export const logoUrl = '/media/logo.webp';
export function imageUrl(
  index: number,
  profile = 'mobile',
  format = 'webp',
): string {
  const asset = imageAssets[index];
  if (!asset) throw new Error('Unknown public image reference');
  return `${asset.base}${profile}.${format}`;
}
