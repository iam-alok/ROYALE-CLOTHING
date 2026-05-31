'use client';

const colorMap: Record<string, string> = {
  Black: '#111114',
  'Jet Black': '#0a0a0c',
  Charcoal: '#36363c',
  Bone: '#e7e1d4',
  Onyx: '#1a1a1f',
  Slate: '#52525e',
  Sand: '#cbb893',
  Ivory: '#f3efe3',
  Sky: '#9cc6e8',
  Olive: '#6b6f3a',
  Cognac: '#8a4b2c',
  'Triple White': '#f5f5f5',
  Phantom: '#2b2b30',
  Volt: '#c6f135',
  Stone: '#b9b2a3',
  Sage: '#9aa583',
  Indigo: '#3b4a73',
  'Royal Blue': '#2a3b8f',
  Maroon: '#6e1f2b',
  Graphite: '#3a3a40',
  Neon: '#b388ff',
  Champagne: '#e8d3a8',
  Midnight: '#1a1f3a',
  Rose: '#d98aa0',
  Cloud: '#e9e9ef',
  Lilac: '#c8b6e2',
  Mist: '#cdd6d8',
  Blush: '#e8c2c8',
  Camel: '#c19a6b',
  Grey: '#8a8a92',
  Pearl: '#eceae2',
  'Vintage Blue': '#6f86a8',
  Ecru: '#dcd3bd',
  Emerald: '#1f6b52',
  Ruby: '#8f1d36',
  'Royal Gold': '#caa450',
  Cream: '#efe7d4',
  Violet: '#7c4dff',
  White: '#ffffff',
  Navy: '#1f2a44',
  Red: '#b3242f',
  'Storm Grey': '#55555f',
  Forest: '#274532',
  'Mid Blue': '#4a6da8',
  'Blue/Volt': '#3a6df0',
  'Black/Red': '#1a1a1a',
  Khaki: '#b3a380',
  Peach: '#f2c2a0',
  Mint: '#a8e0c8',
  Coral: '#f08a6d',
  Gold: '#caa450',
  Butter: '#f3e6a8',
  Pink: '#f0a8c0',
  'Floral Cream': '#efe7d4',
  Free: '#888',
};

interface ColorSelectorProps {
  colors: string[];
  selected: string | null;
  onSelect: (color: string) => void;
}

export default function ColorSelector({ colors, selected, onSelect }: ColorSelectorProps) {
  return (
    <div>
      <p className="mb-3 text-sm font-medium text-white/80">
        Color {selected && <span className="text-white/50">— {selected}</span>}
      </p>
      <div className="flex flex-wrap gap-3">
        {colors.map((color) => {
          const active = selected === color;
          return (
            <button
              key={color}
              aria-label={color}
              onClick={() => onSelect(color)}
              className={`relative h-9 w-9 rounded-full border-2 transition-transform ${
                active ? 'border-accent scale-110 shadow-neon' : 'border-white/20'
              }`}
              style={{ backgroundColor: colorMap[color] ?? '#888' }}
            />
          );
        })}
      </div>
    </div>
  );
}
