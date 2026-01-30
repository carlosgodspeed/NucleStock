import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Palette, RotateCcw, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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

interface ThemePreset {
  name: string;
  colors: ThemeColors;
}

const defaultTheme: ThemeColors = {
  background: '220 26% 14%',
  foreground: '213 31% 91%',
  card: '222 33% 17%',
  primary: '210 80% 65%',
  secondary: '175 60% 60%',
  accent: '338 75% 68%',
  muted: '217 33% 22%',
  border: '217 33% 25%',
};

const presets: ThemePreset[] = [
  {
    name: 'Padrão (Azul)',
    colors: defaultTheme,
  },
  {
    name: 'Esmeralda',
    colors: {
      background: '160 30% 12%',
      foreground: '150 20% 90%',
      card: '158 35% 15%',
      primary: '158 64% 52%',
      secondary: '175 60% 55%',
      accent: '45 85% 65%',
      muted: '160 25% 20%',
      border: '160 25% 22%',
    },
  },
  {
    name: 'Roxo Noite',
    colors: {
      background: '270 30% 12%',
      foreground: '270 20% 92%',
      card: '268 35% 16%',
      primary: '280 75% 65%',
      secondary: '320 60% 60%',
      accent: '45 85% 65%',
      muted: '270 25% 20%',
      border: '270 25% 24%',
    },
  },
  {
    name: 'Laranja Quente',
    colors: {
      background: '20 25% 12%',
      foreground: '30 20% 92%',
      card: '22 30% 15%',
      primary: '25 90% 55%',
      secondary: '45 85% 60%',
      accent: '0 75% 60%',
      muted: '20 20% 18%',
      border: '20 20% 22%',
    },
  },
  {
    name: 'Oceano',
    colors: {
      background: '200 35% 10%',
      foreground: '200 20% 92%',
      card: '200 40% 14%',
      primary: '195 85% 55%',
      secondary: '180 60% 50%',
      accent: '170 70% 55%',
      muted: '200 30% 18%',
      border: '200 30% 22%',
    },
  },
  {
    name: 'Rosa Suave',
    colors: {
      background: '340 25% 12%',
      foreground: '340 15% 92%',
      card: '338 30% 16%',
      primary: '338 75% 60%',
      secondary: '310 60% 55%',
      accent: '280 65% 60%',
      muted: '340 20% 18%',
      border: '340 20% 22%',
    },
  },
];

const hslToHex = (hsl: string): string => {
  const parts = hsl.split(' ').map(p => parseFloat(p));
  if (parts.length < 3) return '#000000';
  
  const h = parts[0];
  const s = parts[1] / 100;
  const l = parts[2] / 100;

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = l - c / 2;

  let r = 0, g = 0, b = 0;

  if (0 <= h && h < 60) { r = c; g = x; b = 0; }
  else if (60 <= h && h < 120) { r = x; g = c; b = 0; }
  else if (120 <= h && h < 180) { r = 0; g = c; b = x; }
  else if (180 <= h && h < 240) { r = 0; g = x; b = c; }
  else if (240 <= h && h < 300) { r = x; g = 0; b = c; }
  else if (300 <= h && h < 360) { r = c; g = 0; b = x; }

  const toHex = (n: number) => {
    const hex = Math.round((n + m) * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

const hexToHsl = (hex: string): string => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return '0 0% 0%';

  let r = parseInt(result[1], 16) / 255;
  let g = parseInt(result[2], 16) / 255;
  let b = parseInt(result[3], 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
};

const ThemeCustomizer = () => {
  const { toast } = useToast();
  const [currentTheme, setCurrentTheme] = useState<ThemeColors>(defaultTheme);
  const [selectedPreset, setSelectedPreset] = useState<string>('Padrão (Azul)');

  useEffect(() => {
    const savedTheme = localStorage.getItem('custom-theme');
    const savedPreset = localStorage.getItem('theme-preset');
    if (savedTheme) {
      const parsed = JSON.parse(savedTheme);
      setCurrentTheme(parsed);
      applyTheme(parsed);
    }
    if (savedPreset) {
      setSelectedPreset(savedPreset);
    }
  }, []);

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

  const handlePresetSelect = (preset: ThemePreset) => {
    setCurrentTheme(preset.colors);
    setSelectedPreset(preset.name);
    applyTheme(preset.colors);
    localStorage.setItem('custom-theme', JSON.stringify(preset.colors));
    localStorage.setItem('theme-preset', preset.name);
    toast({ title: `Tema "${preset.name}" aplicado!` });
  };

  const handleColorChange = (key: keyof ThemeColors, hexValue: string) => {
    const hslValue = hexToHsl(hexValue);
    const newTheme = { ...currentTheme, [key]: hslValue };
    setCurrentTheme(newTheme);
    setSelectedPreset('Personalizado');
    applyTheme(newTheme);
    localStorage.setItem('custom-theme', JSON.stringify(newTheme));
    localStorage.setItem('theme-preset', 'Personalizado');
  };

  const handleReset = () => {
    setCurrentTheme(defaultTheme);
    setSelectedPreset('Padrão (Azul)');
    applyTheme(defaultTheme);
    localStorage.removeItem('custom-theme');
    localStorage.setItem('theme-preset', 'Padrão (Azul)');
    toast({ title: 'Tema redefinido para o padrão!' });
  };

  const colorLabels: Record<keyof ThemeColors, string> = {
    background: 'Fundo',
    foreground: 'Texto',
    card: 'Cards',
    primary: 'Primária',
    secondary: 'Secundária',
    accent: 'Destaque',
    muted: 'Suave',
    border: 'Bordas',
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Palette className="h-5 w-5" />
          Temas e Cores
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Preset Themes */}
        <div className="space-y-3">
          <Label className="text-base font-medium">Temas Prontos</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {presets.map((preset) => (
              <button
                key={preset.name}
                onClick={() => handlePresetSelect(preset)}
                className={`relative p-3 rounded-lg border-2 transition-all hover:scale-105 ${
                  selectedPreset === preset.name
                    ? 'border-primary ring-2 ring-primary/30'
                    : 'border-border hover:border-primary/50'
                }`}
                style={{
                  background: `hsl(${preset.colors.card})`,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ background: `hsl(${preset.colors.primary})` }}
                  />
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ background: `hsl(${preset.colors.secondary})` }}
                  />
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ background: `hsl(${preset.colors.accent})` }}
                  />
                </div>
                <span
                  className="text-sm font-medium"
                  style={{ color: `hsl(${preset.colors.foreground})` }}
                >
                  {preset.name}
                </span>
                {selectedPreset === preset.name && (
                  <Check className="absolute top-2 right-2 h-4 w-4 text-primary" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Colors */}
        <div className="space-y-3">
          <Label className="text-base font-medium">Personalizar Cores</Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {(Object.keys(currentTheme) as Array<keyof ThemeColors>).map((key) => (
              <div key={key} className="space-y-2">
                <Label htmlFor={key} className="text-sm text-muted-foreground">
                  {colorLabels[key]}
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    id={key}
                    type="color"
                    value={hslToHex(currentTheme[key])}
                    onChange={(e) => handleColorChange(key, e.target.value)}
                    className="w-12 h-10 p-1 cursor-pointer rounded border-border"
                  />
                  <div
                    className="flex-1 h-10 rounded border border-border"
                    style={{ background: `hsl(${currentTheme[key]})` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reset Button */}
        <div className="pt-4 border-t border-border">
          <Button
            variant="outline"
            onClick={handleReset}
            className="flex items-center gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            Redefinir para Padrão
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ThemeCustomizer;
