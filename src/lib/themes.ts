// TallyHub v3.0 - Theme Configuration
// All 32 DaisyUI themes with metadata

export interface Theme {
  name: string;
  id: string;
  type: 'light' | 'dark';
  description: string;
}

export const themes: Theme[] = [
  // Light Themes
  { name: 'Light', id: 'light', type: 'light', description: 'Clean and minimal light theme' },
  { name: 'Cupcake', id: 'cupcake', type: 'light', description: 'Sweet pastel colors' },
  { name: 'Bumblebee', id: 'bumblebee', type: 'light', description: 'Yellow and black, energetic' },
  { name: 'Emerald', id: 'emerald', type: 'light', description: 'Fresh green professional theme' },
  { name: 'Corporate', id: 'corporate', type: 'light', description: 'Business-oriented clean design' },
  { name: 'Retro', id: 'retro', type: 'light', description: 'Nostalgic vintage colors' },
  { name: 'Cyberpunk', id: 'cyberpunk', type: 'light', description: 'Neon futuristic vibes' },
  { name: 'Valentine', id: 'valentine', type: 'light', description: 'Romantic pink tones' },
  { name: 'Garden', id: 'garden', type: 'light', description: 'Natural green theme' },
  { name: 'Lofi', id: 'lofi', type: 'light', description: 'Calm and relaxing aesthetic' },
  { name: 'Pastel', id: 'pastel', type: 'light', description: 'Soft pastel colors' },
  { name: 'Fantasy', id: 'fantasy', type: 'light', description: 'Magical purple theme' },
  { name: 'Wireframe', id: 'wireframe', type: 'light', description: 'Minimalist wireframe style' },
  { name: 'CMYK', id: 'cmyk', type: 'light', description: 'Print-inspired colors' },
  { name: 'Autumn', id: 'autumn', type: 'light', description: 'Warm autumn colors' },
  { name: 'Acid', id: 'acid', type: 'light', description: 'Bright neon colors' },
  { name: 'Lemonade', id: 'lemonade', type: 'light', description: 'Fresh citrus theme' },
  { name: 'Winter', id: 'winter', type: 'light', description: 'Cool winter palette' },
  { name: 'Nord', id: 'nord', type: 'light', description: 'Arctic-inspired color scheme' },
  
  // Dark Themes
  { name: 'Dark', id: 'dark', type: 'dark', description: 'Classic dark theme' },
  { name: 'Synthwave', id: 'synthwave', type: 'dark', description: '80s retro neon' },
  { name: 'Halloween', id: 'halloween', type: 'dark', description: 'Spooky orange and purple' },
  { name: 'Forest', id: 'forest', type: 'dark', description: 'Deep forest greens' },
  { name: 'Aqua', id: 'aqua', type: 'dark', description: 'Ocean-inspired blues' },
  { name: 'Black', id: 'black', type: 'dark', description: 'Pure black OLED theme' },
  { name: 'Luxury', id: 'luxury', type: 'dark', description: 'Gold and black elegance' },
  { name: 'Dracula', id: 'dracula', type: 'dark', description: 'Popular dark theme' },
  { name: 'Business', id: 'business', type: 'dark', description: 'Professional dark theme' },
  { name: 'Night', id: 'night', type: 'dark', description: 'Deep navy night theme' },
  { name: 'Coffee', id: 'coffee', type: 'dark', description: 'Warm coffee tones' },
  { name: 'Dim', id: 'dim', type: 'dark', description: 'Dimmed comfortable dark' },
  { name: 'Sunset', id: 'sunset', type: 'dark', description: 'Warm sunset colors' },
];

export const lightThemes = themes.filter(t => t.type === 'light');
export const darkThemes = themes.filter(t => t.type === 'dark');

export const defaultTheme = 'corporate';

// Theme categories for the theme picker
export const themeCategories = {
  professional: ['corporate', 'business', 'emerald', 'light', 'dark'],
  creative: ['cyberpunk', 'synthwave', 'retro', 'acid', 'cmyk'],
  nature: ['garden', 'forest', 'autumn', 'winter', 'aqua'],
  cozy: ['lofi', 'coffee', 'dim', 'pastel', 'cupcake'],
  bold: ['bumblebee', 'halloween', 'luxury', 'dracula', 'valentine'],
};

// Recommended themes for business use
export const recommendedForBusiness: string[] = [
  'corporate',
  'business', 
  'emerald',
  'light',
  'dark',
  'nord',
  'winter',
];
