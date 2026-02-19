import type { AvatarPreset } from '@/types/educate'

// Placeholder avatars using inline SVG data URIs with gradient backgrounds
function generateAvatarSvg(color1: string, color2: string, initials: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${color1}"/>
        <stop offset="100%" style="stop-color:${color2}"/>
      </linearGradient>
    </defs>
    <circle cx="60" cy="60" r="60" fill="url(#g)"/>
    <text x="60" y="65" text-anchor="middle" dominant-baseline="middle" font-family="system-ui,sans-serif" font-size="36" font-weight="600" fill="white">${initials}</text>
  </svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

export const avatarPresets: AvatarPreset[] = [
  { id: 'avatar-01', src: generateAvatarSvg('#8B5CF6', '#6366F1', 'AV'), label: 'Aurora' },
  { id: 'avatar-02', src: generateAvatarSvg('#EC4899', '#F43F5E', 'LN'), label: 'Luna' },
  { id: 'avatar-03', src: generateAvatarSvg('#3B82F6', '#06B6D4', 'MX'), label: 'Max' },
  { id: 'avatar-04', src: generateAvatarSvg('#10B981', '#14B8A6', 'SG'), label: 'Sage' },
  { id: 'avatar-05', src: generateAvatarSvg('#F59E0B', '#EF4444', 'NV'), label: 'Nova' },
  { id: 'avatar-06', src: generateAvatarSvg('#6366F1', '#8B5CF6', 'RL'), label: 'Riley' },
  { id: 'avatar-07', src: generateAvatarSvg('#14B8A6', '#3B82F6', 'AX'), label: 'Alex' },
  { id: 'avatar-08', src: generateAvatarSvg('#F43F5E', '#EC4899', 'ZR'), label: 'Zara' },
  { id: 'avatar-09', src: generateAvatarSvg('#8B5CF6', '#3B82F6', 'KA'), label: 'Kai' },
  { id: 'avatar-10', src: generateAvatarSvg('#EF4444', '#F59E0B', 'EL'), label: 'Ella' },
  { id: 'avatar-11', src: generateAvatarSvg('#06B6D4', '#10B981', 'OM'), label: 'Omar' },
  { id: 'avatar-12', src: generateAvatarSvg('#A855F7', '#EC4899', 'MY'), label: 'Maya' },
]
