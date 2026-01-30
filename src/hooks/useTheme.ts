import { useEffect } from 'react';

interface ThemeColors {
  background: string;
  foreground: string;
  card: string;
  primary: string;
  secondary: string;
  accent: string;
  muted: string;
  border: string;
}

export const useTheme = () => {
  useEffect(() => {
    const savedTheme = localStorage.getItem('custom-theme');
    if (savedTheme) {
      const colors: ThemeColors = JSON.parse(savedTheme);
      applyTheme(colors);
    }
  }, []);
};

const applyTheme = (colors: ThemeColors) => {
  const root = document.documentElement;
  
  root.style.setProperty('--background', colors.background);
  root.style.setProperty('--foreground', colors.foreground);
  root.style.setProperty('--card', colors.card);
  root.style.setProperty('--card-foreground', colors.foreground);
  root.style.setProperty('--popover', colors.card);
  root.style.setProperty('--popover-foreground', colors.foreground);
  root.style.setProperty('--primary', colors.primary);
  root.style.setProperty('--secondary', colors.secondary);
  root.style.setProperty('--accent', colors.accent);
  root.style.setProperty('--muted', colors.muted);
  root.style.setProperty('--muted-foreground', `${colors.foreground.split(' ')[0]} 20% 65%`);
  root.style.setProperty('--border', colors.border);
  root.style.setProperty('--input', colors.muted);
  root.style.setProperty('--ring', colors.primary);
  root.style.setProperty('--sidebar-background', colors.card);
  root.style.setProperty('--sidebar-foreground', colors.foreground);
  root.style.setProperty('--sidebar-primary', colors.primary);
  root.style.setProperty('--sidebar-accent', colors.muted);
  root.style.setProperty('--sidebar-accent-foreground', colors.foreground);
  root.style.setProperty('--sidebar-border', colors.border);
  root.style.setProperty('--sidebar-ring', colors.primary);
  root.style.setProperty('--chart-1', colors.primary);
  root.style.setProperty('--chart-2', colors.secondary);
  root.style.setProperty('--chart-3', colors.accent);
};
