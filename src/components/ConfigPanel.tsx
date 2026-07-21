import React from 'react';
import { User, Shield, Brain, Sparkles, Check } from 'lucide-react';
import { SessionConfig, RoleType, ROLE_LABELS } from '../types';

interface ConfigPanelProps {
  config: SessionConfig;
  onChange: (config: SessionConfig) => void;
  isSessionActive: boolean;
}

const PERSONALITY_OPTIONS = [
  { id: 'Khó tính', label: 'Khó tính' },
  { id: 'Cáu gắt', label: 'Cáu gắt' },
  { id: 'Thân thiện', label: 'Thân thiện' },
  { id: 'Rụt rè', label: 'Rụt rè' },
  { id: 'Lo lắng', label: 'Lo lắng' },
  { id: 'Hay phản biện', label: 'Hay phản biện' },
  { id: 'Đòi hỏi cao', label: 'Đòi hỏi cao' },
  { id: 'Quan tâm học phí', label: 'Quan tâm học phí' },
  { id: 'Quan tâm kết quả học', label: 'Quan tâm kết quả' },
  { id: 'Hay so sánh với trường khác', label: 'Hay so sánh trường' },
  { id: 'Không tin tưởng', label: 'Không tin tưởng' },
  { id: 'Hỏi rất kỹ', label: 'Hỏi rất kỹ' },
  { id: 'Nóng vội', label: 'Nóng vội' },
  { id: 'Ít nói', label: 'Ít nói' },
  { id: 'Thích tranh luận', label: 'Thích tranh luận' },
];

const DIFFICULTY_OPTIONS = [
  {
    id: 'easy',
    label: 'Dễ',
    desc: 'Chỉ hỏi đúng nội dung có trong tài liệu tri thức.',
    color: 'border-green-200 hover:border-green-300 text-green-700 bg-green-50/20',
    activeColor: 'ring-2 ring-green-500 border-green-500 bg-green-50 text-green-900',
  },
  {
    id: 'medium',
    label: 'Trung bình',
    desc: '70% trong tài liệu, 30% tình huống thực tế ngoài tài liệu.',
    color: 'border-amber-200 hover:border-amber-300 text-amber-700 bg-amber-50/20',
    activeColor: 'ring-2 ring-amber-500 border-amber-500 bg-amber-50 text-amber-900',
  },
  {
    id: 'hard',
    label: 'Khó',
    desc: '50% bám tài liệu, 50% ngoài tài liệu. Có phản biện mạnh mẽ.',
    color: 'border-orange-200 hover:border-orange-300 text-orange-700 bg-orange-50/20',
    activeColor: 'ring-2 ring-orange-500 border-orange-500 bg-orange-50 text-orange-900',
  },
  {
    id: 'expert',
    label: 'Chuyên gia',
    desc: 'Chất vấn dồn dập, đánh đố, thay đổi cảm xúc, quay lại lật vấn đề.',
    color: 'border-red-200 hover:border-red-300 text-red-700 bg-red-50/20',
    activeColor: 'ring-2 ring-red-500 border-red-500 bg-red-50 text-red-900',
  },
];

export default function ConfigPanel({ config, onChange, isSessionActive }: ConfigPanelProps) {
  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...config, role: e.target.value as RoleType });
  };

  const togglePersonality = (trait: string) => {
    if (isSessionActive) return;
    const isSelected = config.personalities.includes(trait);
    const updated = isSelected
      ? config.personalities.filter((p) => p !== trait)
      : [...config.personalities, trait];
    onChange({ ...config, personalities: updated });
  };

  const handleDifficultyChange = (diff: 'easy' | 'medium' | 'hard' | 'expert') => {
    if (isSessionActive) return;
    onChange({ ...config, difficulty: diff });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col gap-6" id="config-panel-section">
      {/* Block Title */}
      <div className="flex items-center gap-2.5">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
          <Brain className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-slate-800">Thiết lập nhân vật hội thoại</h2>
          <p className="text-xs text-slate-500">Định hình tính cách & độ khó của đối tác</p>
        </div>
      </div>

      {/* 1. Chọn vai nhân vật */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
          <User className="w-4.5 h-4.5 text-slate-400" />
          Vai nhân vật mô phỏng
        </label>
        <div className="relative">
          <select
            value={config.role}
            onChange={handleRoleChange}
            disabled={isSessionActive}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 disabled:opacity-75 disabled:cursor-not-allowed transition-all appearance-none"
          >
            {Object.entries(ROLE_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </div>
      </div>

      {/* 2. Tính cách */}
      <div className="space-y-2.5">
        <label className="text-xs font-semibold text-slate-700 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4.5 h-4.5 text-slate-400" />
            Nét tính cách chủ đạo <span className="text-[10px] text-slate-400 font-normal">(Chọn nhiều)</span>
          </span>
          {config.personalities.length > 0 && !isSessionActive && (
            <button
              onClick={() => onChange({ ...config, personalities: [] })}
              className="text-[10px] text-red-500 hover:underline font-medium"
            >
              Xóa chọn
            </button>
          )}
        </label>
        <div className="flex flex-wrap gap-1.5 max-h-[160px] overflow-y-auto pr-1">
          {PERSONALITY_OPTIONS.map((trait) => {
            const isSelected = config.personalities.includes(trait.id);
            return (
              <button
                key={trait.id}
                onClick={() => togglePersonality(trait.id)}
                disabled={isSessionActive}
                className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all flex items-center gap-1 ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-100/50'
                } ${isSessionActive ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                {trait.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Mức độ khó */}
      <div className="space-y-3">
        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
          <Shield className="w-4.5 h-4.5 text-slate-400" />
          Mức độ thử thách hội thoại
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {DIFFICULTY_OPTIONS.map((diff) => {
            const isActive = config.difficulty === diff.id;
            const customActiveColor = isActive
              ? 'ring-2 ring-blue-600 border-blue-600 bg-blue-50/50 text-blue-900'
              : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-slate-50/30';
            return (
              <button
                key={diff.id}
                onClick={() => handleDifficultyChange(diff.id as any)}
                disabled={isSessionActive}
                className={`p-3 rounded-xl border text-left transition-all flex flex-col gap-1 ${customActiveColor} ${isSessionActive ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-bold uppercase tracking-wider">{diff.label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-blue-600" />
                  )}
                </div>
                <span className="text-[10px] text-slate-500 leading-normal font-normal">
                  {diff.desc}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
