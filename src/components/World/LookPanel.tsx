import React from 'react';
import { DRESS_COLORS, HAIR_COLORS, HAIR_STYLES, HairStyle, WorldLook } from '../../types/world';
import { PrimaryButton } from './WorldPanel';

const STYLE_NAMES: Record<HairStyle, string> = { pigtails: 'Tóc hai bím', bun: 'Tóc búi', long: 'Tóc dài' };
const COLOR_NAMES: Record<string, string> = {
  '#5b3a29': 'nâu', '#2f2a3a': 'đen', '#d98a4e': 'hạt dẻ', '#f3c969': 'vàng', '#f28cb8': 'hồng', '#9b86e8': 'tím',
  '#ff8fb8': 'hồng', '#a78bfa': 'tím', '#6cc5f0': 'xanh da trời', '#7fd6a4': 'xanh lá', '#ffc65c': 'vàng', '#ff8a7a': 'cam san hô',
};

interface LookPanelProps {
  look: WorldLook;
  onChange: (look: WorldLook) => void;
  onDone: () => void;
}

const Swatches: React.FC<{ label: string; colors: readonly string[]; value: string; onPick: (color: string) => void }> = ({ label, colors, value, onPick }) => (
  <div className="flex items-center gap-3">
    <span className="w-9 shrink-0 font-bold text-slate-700">{label}</span>
    <div className="flex gap-1.5">
      {colors.map((color) => (
        <button
          key={color}
          onClick={() => onPick(color)}
          aria-label={`${label} màu ${COLOR_NAMES[color]}`}
          aria-pressed={value === color}
          className={`h-10 w-10 max-[380px]:h-9 max-[380px]:w-9 cursor-pointer rounded-full border-4 ${value === color ? 'scale-110 border-pink-600' : 'border-white shadow'}`}
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  </div>
);

/** Bảng chọn kiểu tóc và váy; nhân vật 3D phía trên đổi theo ngay. */
export const LookPanel: React.FC<LookPanelProps> = ({ look, onChange, onDone }) => (
  <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center p-3 animate-fade-in">
    <section aria-label="Chọn nhân vật" className="grid w-full max-w-md gap-3 rounded-[2rem] border-4 border-white bg-[#fff8f3] p-4 shadow-2xl">
      <h2 className="text-center text-xl text-pink-900">Bé chọn nhân vật nhé!</h2>
      <div className="grid grid-cols-3 gap-2">
        {HAIR_STYLES.map((style) => (
          <button
            key={style}
            onClick={() => onChange({ ...look, hairStyle: style })}
            aria-pressed={look.hairStyle === style}
            className={`cursor-pointer rounded-2xl border-3 bg-white py-2 font-bold text-slate-800 ${look.hairStyle === style ? 'border-pink-500' : 'border-pink-100 hover:border-pink-300'}`}
          >
            {STYLE_NAMES[style]}
          </button>
        ))}
      </div>
      <Swatches label="Tóc" colors={HAIR_COLORS} value={look.hairColor} onPick={(hairColor) => onChange({ ...look, hairColor })} />
      <Swatches label="Váy" colors={DRESS_COLORS} value={look.dressColor} onPick={(dressColor) => onChange({ ...look, dressColor })} />
      <PrimaryButton onClick={onDone}>Vào thị trấn</PrimaryButton>
    </section>
  </div>
);
