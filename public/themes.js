window.STUDIO_THEMES = {
  aloft_nye: {
    id: 'aloft_nye', name: 'Aloft Midnight', emoji: '💚', desc: 'Royal navy, lime brush & magenta',
    bg: 'radial-gradient(circle at 82% 16%, rgba(232,121,200,0.22) 0%, transparent 32%), radial-gradient(circle at 18% 82%, rgba(246,196,83,0.18) 0%, transparent 34%), linear-gradient(160deg, #101545 0%, #0d1035 55%, #06081e 100%)',
    accent: '#d1df3c', boxBg: 'rgba(8, 11, 38, 0.78)', boxBorder: 'rgba(209, 223, 60, 0.45)',
    text: '#ffffff', leaves: false,
    bodyFont: "'Montserrat', system-ui, sans-serif",
    headingFont: "'Caveat Brush', cursive",
    headingTilt: '-3deg',
    subtitleCase: 'lowercase',
    subtitleTrack: '0.04em',
    fwColors: ['#d1df3c', '#f6c453', '#e879c8', '#ffffff', '#f59e0b', '#c084fc']
  },
  sunset_palms: {
    id: 'sunset_palms', name: 'Sunset Palms', emoji: '🌅', desc: 'Warm amber dusk & foliage',
    bg: 'radial-gradient(circle at 50% 0%, #ea6a1e 0%, #8e2e0a 52%, #140d0a 100%)',
    accent: '#ffd166', boxBg: 'rgba(20, 32, 22, 0.56)', boxBorder: 'rgba(255, 209, 102, 0.44)',
    text: '#fffaf0', leaves: true
  },
  ocean_breeze: {
    id: 'ocean_breeze', name: 'Ocean Breeze', emoji: '🌊', desc: 'Lagoon cyan & coastal mist',
    bg: 'linear-gradient(175deg, #06b6d4 0%, #0e7490 48%, #072030 100%)',
    accent: '#fde68a', boxBg: 'rgba(7, 32, 48, 0.48)', boxBorder: 'rgba(255, 255, 255, 0.36)',
    text: '#ffffff', leaves: false
  },
  starlight_gold: {
    id: 'starlight_gold', name: 'Starlight Gold', emoji: '✨', desc: 'Deep indigo sky & champagne',
    bg: 'radial-gradient(circle at 50% 12%, #1d2752 0%, #0b1024 66%, #050814 100%)',
    accent: '#f4c353', boxBg: 'rgba(18, 24, 48, 0.68)', boxBorder: 'rgba(244, 195, 83, 0.42)',
    text: '#f8fafc', leaves: false
  },
  velvet_crimson: {
    id: 'velvet_crimson', name: 'Velvet Crimson', emoji: '🍷', desc: 'Grand hall burgundy & brass',
    bg: 'radial-gradient(circle at 50% 18%, #7f1d2f 0%, #3b0a16 62%, #150409 100%)',
    accent: '#f6c860', boxBg: 'rgba(42, 8, 17, 0.62)', boxBorder: 'rgba(246, 200, 96, 0.42)',
    text: '#fff7ed', leaves: false
  },
  obsidian_luxe: {
    id: 'obsidian_luxe', name: 'Obsidian Luxe', emoji: '◆', desc: 'Charcoal matte & brushed gold',
    bg: 'radial-gradient(circle at 50% 22%, #292418 0%, #0f0e0b 65%, #060605 100%)',
    accent: '#e4bc62', boxBg: 'rgba(20, 18, 13, 0.74)', boxBorder: 'rgba(228, 188, 98, 0.42)',
    text: '#faf6ec', leaves: false
  },
  frost_night: {
    id: 'frost_night', name: 'Frost Night', emoji: '❄', desc: 'Crisp sapphire & silver glow',
    bg: 'radial-gradient(circle at 50% 10%, #1e4d7b 0%, #0c2342 62%, #050f1f 100%)',
    accent: '#bae6fd', boxBg: 'rgba(12, 35, 66, 0.56)', boxBorder: 'rgba(186, 230, 253, 0.44)',
    text: '#f0f9ff', leaves: false, snow: true
  },
  electric_pulse: {
    id: 'electric_pulse', name: 'Electric Pulse', emoji: '🎵', desc: 'Violet lounge & magenta glow',
    bg: 'radial-gradient(circle at 25% 15%, #7e22ce 0%, #3b0764 48%, #0a0417 100%)',
    accent: '#f472b6', boxBg: 'rgba(22, 8, 42, 0.64)', boxBorder: 'rgba(96, 165, 250, 0.5)',
    text: '#ffffff', leaves: false
  },
  grid_horizon: {
    id: 'grid_horizon', name: 'Grid Horizon', emoji: '⚡', desc: 'Sleek teal & midnight slate',
    bg: 'radial-gradient(circle at 50% 12%, #0c354c 0%, #06111c 62%, #02060c 100%)',
    accent: '#22d3ee', boxBg: 'rgba(6, 18, 32, 0.72)', boxBorder: 'rgba(34, 211, 238, 0.48)',
    text: '#ecfeff', leaves: false
  },
  polar_glow: {
    id: 'polar_glow', name: 'Polar Glow', emoji: '🌌', desc: 'Emerald mist & arctic sky',
    bg: 'linear-gradient(135deg, #064e46 0%, #0c2142 52%, #1d1038 100%)',
    accent: '#34d399', boxBg: 'rgba(10, 26, 40, 0.6)', boxBorder: 'rgba(52, 211, 153, 0.44)',
    text: '#f0fdfa', leaves: false
  }
};


// Apply Aloft Midnight typography across all backdrop styles
Object.keys(window.STUDIO_THEMES).forEach(function (k) {
  var t = window.STUDIO_THEMES[k];
  t.bodyFont = "'Montserrat', system-ui, sans-serif";
  t.headingFont = "'Caveat Brush', cursive";
  t.headingTilt = '-3deg';
  t.subtitleCase = 'lowercase';
  t.subtitleTrack = '0.04em';
});

window.slugifyHotel = function (name) {
  return String(name || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64) || 'aloft-hotel';
};
