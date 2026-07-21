import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  TrendingUp,
  BookOpen,
  MessageSquare,
  ThumbsUp,
  Sparkles,
  ChevronRight,
  UserX,
  FileQuestion,
  HelpCircle as InfoIcon,
  Smile
} from 'lucide-react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { EvaluationReport, ROLE_LABELS, SessionConfig } from '../types';

interface EvaluationDashboardProps {
  report: EvaluationReport;
  config: SessionConfig;
  onReset: () => void;
}

export default function EvaluationDashboard({ report, config, onReset }: EvaluationDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'sentences' | 'samples' | 'advice'>('overview');

  const { overallScore, criteria, sentenceEvaluation, commonErrors, sampleAnswers, actionableAdvice } = report;

  // Map criteria to chart data format
  const chartData = [
    { subject: 'Độ chính xác', value: criteria.infoAccuracy, fullMark: 100 },
    { subject: 'Thái độ', value: criteria.attitude, fullMark: 100 },
    { subject: 'Giải thích', value: criteria.explanation, fullMark: 100 },
    { subject: 'Thuyết phục', value: criteria.persuasiveness, fullMark: 100 },
    { subject: 'Xử lý phản đối', value: criteria.objectionHandling, fullMark: 100 },
    { subject: 'Đồng cảm', value: criteria.empathy, fullMark: 100 },
    { subject: 'Giao tiếp', value: criteria.communication, fullMark: 100 },
    { subject: 'Dẫn dắt', value: criteria.leadership, fullMark: 100 },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-600 bg-emerald-50 border-emerald-100';
    if (score >= 70) return 'text-blue-600 bg-blue-50 border-blue-100';
    if (score >= 50) return 'text-amber-600 bg-amber-50 border-amber-100';
    return 'text-red-600 bg-red-50 border-red-100';
  };

  const getProgressBarColor = (score: number) => {
    if (score >= 85) return 'bg-emerald-500';
    if (score >= 70) return 'bg-blue-600';
    if (score >= 50) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col gap-8" id="evaluation-dashboard-section">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl shadow-2xs">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Báo cáo đánh giá phiên giao tiếp</h2>
            <p className="text-xs text-slate-500">Phân tích kỹ năng sư phạm &amp; đối chiếu tri thức</p>
          </div>
        </div>
        <button
          onClick={onReset}
          className="px-5 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs hover:shadow-md transition-all self-start sm:self-auto cursor-pointer"
        >
          Luyện tập phiên mới
        </button>
      </div>

      {/* Main Score & Core metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Score circle and Radar Chart */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-slate-50/50 border border-slate-200 rounded-2xl">
          <div className="text-center mb-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Điểm tổng kết</span>
            <div className="relative inline-flex items-center justify-center">
              {/* Circular gauge */}
              <svg className="w-32 h-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="54"
                  stroke="#e2e8f0"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="54"
                  stroke={overallScore >= 85 ? '#10b981' : overallScore >= 70 ? '#2563eb' : overallScore >= 50 ? '#f59e0b' : '#ef4444'}
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={339.292}
                  strokeDashoffset={339.292 - (339.292 * overallScore) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-extrabold text-slate-800">{overallScore}</span>
                <span className="text-[10px] font-bold text-slate-400">/ 100</span>
              </div>
            </div>
          </div>

          <div className="w-full h-56 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="#f1f5f9" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 500 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 8 }} />
                <Radar
                  name="Điểm năng lực"
                  dataKey="value"
                  stroke="#2563eb"
                  fill="#3b82f6"
                  fillOpacity={0.2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Detailed Progress Criteria */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-slate-500" />
              Chi tiết chỉ số kỹ năng
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {[
                { label: 'Độ chính xác thông tin', value: criteria.infoAccuracy, desc: 'Bám sát dữ liệu chính sách học phí, nội quy' },
                { label: 'Thái độ ứng xử', value: criteria.attitude, desc: 'Sự chuyên nghiệp, lịch sự, đúng mực' },
                { label: 'Khả năng giải thích', value: criteria.explanation, desc: 'Nói năng rõ ràng, lập luận mạch lạc' },
                { label: 'Khả năng thuyết phục', value: criteria.persuasiveness, desc: 'Lôi cuốn đối phương đồng ý giải pháp' },
                { label: 'Xử lý phản đối', value: criteria.objectionHandling, desc: 'Giải quyết các câu vặn vẹo khéo léo' },
                { label: 'Khả năng đồng cảm', value: criteria.empathy, desc: 'Sự lắng nghe, thấu cảm, xoa dịu cảm xúc' },
                { label: 'Khả năng giao tiếp', value: criteria.communication, desc: 'Từ ngữ sư phạm, tự nhiên, rành mạch' },
                { label: 'Khả năng dẫn dắt', value: criteria.leadership, desc: 'Điều hướng hội thoại về hướng tích cực' },
              ].map((c, i) => (
                <div key={i} className="space-y-1 bg-slate-50/20 border border-slate-100 p-3 rounded-xl hover:bg-slate-50 transition-all">
                  <div className="flex justify-between items-center text-xs font-semibold text-slate-800">
                    <span className="truncate">{c.label}</span>
                    <span className={`${overallScore >= 70 ? 'text-blue-600' : 'text-amber-600'}`}>{c.value}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${getProgressBarColor(c.value)} transition-all duration-500`}
                      style={{ width: `${c.value}%` }}
                    />
                  </div>
                  <p className="text-[9px] text-slate-400 truncate leading-normal">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200">
        <nav className="flex space-x-2 -mb-px">
          {[
            { id: 'overview', label: 'Lỗi thường gặp', icon: AlertTriangle },
            { id: 'sentences', label: 'Chi tiết từng câu thoại', icon: MessageSquare },
            { id: 'samples', label: 'Câu trả lời mẫu', icon: Sparkles },
            { id: 'advice', label: 'Cẩm nang thực chiến', icon: BookOpen },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-4 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-all cursor-pointer ${
                  isActive
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Contents */}
      <div className="min-h-[250px]" id="tab-content-area">
        {/* Overview: Common Errors */}
        {activeTab === 'overview' && (
          <div className="space-y-4 animate-fade-in">
            <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-100 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-amber-900">Các lỗi cần lưu ý từ phiên hội thoại này</h4>
                <p className="text-xs text-amber-700 mt-1">Dưới đây là một số thói quen hoặc thiếu sót Gemini phát hiện khi đối thoại. Việc nhận biết và sửa chữa các lỗi này sẽ nâng cao uy tín sư phạm của bạn.</p>
              </div>
            </div>

            {commonErrors.length === 0 ? (
              <div className="p-6 text-center border border-dashed border-slate-200 rounded-xl text-slate-500 text-xs">
                Tuyệt vời! Không phát hiện lỗi sai phổ biến nào. Kỹ năng giao tiếp của bạn rất xuất sắc.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {commonErrors.map((error, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-3">
                    <div className="w-2.5 h-2.5 bg-rose-500 rounded-full shrink-0" />
                    <span className="text-xs font-medium text-slate-700">{error}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Sentences Table / Card List */}
        {activeTab === 'sentences' && (
          <div className="space-y-4 animate-fade-in">
            {/* Desktop Table */}
            <div className="hidden md:block overflow-hidden border border-slate-200 rounded-2xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-3.5 px-4 text-center w-12">STT</th>
                    <th className="py-3.5 px-4 w-1/4">Phụ huynh/Học sinh</th>
                    <th className="py-3.5 px-4 w-1/4">Câu trả lời của bạn</th>
                    <th className="py-3.5 px-4 text-emerald-700">Đúng</th>
                    <th className="py-3.5 px-4 text-amber-700">Thiếu</th>
                    <th className="py-3.5 px-4 text-red-700">Chưa phù hợp</th>
                    <th className="py-3.5 px-4 text-blue-700">Gợi ý viết lại</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                  {sentenceEvaluation.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3 px-4 text-center font-semibold text-slate-500">{item.id}</td>
                      <td className="py-3 px-4 font-medium italic text-slate-600">{item.question}</td>
                      <td className="py-3 px-4 text-slate-800">{item.answer || '(Bỏ qua)'}</td>
                      <td className="py-3 px-4 text-emerald-700 bg-emerald-50/10 font-medium">{item.correct || '—'}</td>
                      <td className="py-3 px-4 text-amber-700 bg-amber-50/10">{item.missing || '—'}</td>
                      <td className="py-3 px-4 text-red-700 bg-red-50/10">{item.incorrect || '—'}</td>
                      <td className="py-3 px-4 text-blue-800 bg-blue-50/10 font-medium">{item.suggestion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {sentenceEvaluation.map((item) => (
                <div key={item.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs font-bold text-blue-600">Lượt đối thoại #{item.id}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Của {ROLE_LABELS[config.role]}</span>
                    <p className="text-xs italic text-slate-700 bg-white p-2.5 rounded-lg border border-slate-100">{item.question}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Bạn trả lời</span>
                    <p className="text-xs text-slate-800 bg-white p-2.5 rounded-lg border border-slate-100">{item.answer || '(Bỏ qua)'}</p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-1.5 text-[10px] leading-relaxed">
                    <div className="bg-emerald-50 text-emerald-800 p-2 rounded-lg">
                      <span className="font-bold block mb-0.5">Đúng</span>
                      <span>{item.correct || '—'}</span>
                    </div>
                    <div className="bg-amber-50 text-amber-800 p-2 rounded-lg">
                      <span className="font-bold block mb-0.5">Thiếu</span>
                      <span>{item.missing || '—'}</span>
                    </div>
                    <div className="bg-red-50 text-red-800 p-2 rounded-lg">
                      <span className="font-bold block mb-0.5">Sai</span>
                      <span>{item.incorrect || '—'}</span>
                    </div>
                  </div>
                  <div className="bg-blue-50 text-blue-900 p-3 rounded-lg text-xs">
                    <span className="font-bold block mb-1 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                      Gợi ý cải thiện
                    </span>
                    <span>{item.suggestion}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sample Answers */}
        {activeTab === 'samples' && (
          <div className="space-y-5 animate-fade-in">
            <p className="text-xs text-slate-500 italic">Dưới đây là phương án viết lại từ chuyên gia ngôn ngữ học học đường của Gemini, tối ưu hóa mức độ đồng cảm và tính thuyết phục:</p>
            {sampleAnswers.length === 0 ? (
              <div className="p-6 text-center border border-dashed border-slate-200 rounded-xl text-slate-500 text-xs">
                Chưa có câu trả lời mẫu cho phiên này.
              </div>
            ) : (
              <div className="space-y-4">
                {sampleAnswers.map((sample, idx) => (
                  <div key={idx} className="p-5 border border-blue-100/60 bg-blue-50/5 rounded-2xl space-y-3.5">
                    <div>
                      <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-bold rounded-md uppercase">Câu hỏi gốc</span>
                      <p className="text-xs font-semibold italic text-slate-700 mt-1.5">"{sample.originalQuestion}"</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                      <div>
                        <span className="px-2 py-0.5 bg-red-50 border border-red-100 text-red-700 text-[10px] font-bold rounded-md uppercase flex items-center w-max gap-1">
                          <UserX className="w-3 h-3" /> Câu trả lời của bạn
                        </span>
                        <p className="text-xs text-slate-600 mt-2">"{sample.originalAnswer || '(Bỏ qua)'}"</p>
                      </div>
                      <div>
                        <span className="px-2 py-0.5 bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-bold rounded-md uppercase flex items-center w-max gap-1">
                          <Smile className="w-3 h-3" /> Phiên bản viết lại mẫu
                        </span>
                        <p className="text-xs font-bold text-slate-900 mt-2 bg-white p-3 rounded-xl border border-emerald-100/40">"{sample.betterAnswer}"</p>
                      </div>
                    </div>

                    <div className="p-3 bg-white/70 border border-blue-50/50 rounded-xl text-xs text-slate-600 flex items-start gap-2">
                      <InfoIcon className="w-4.5 h-4.5 text-blue-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800">Tại sao cách này tốt hơn:</span>
                        <p className="mt-0.5">{sample.explanation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Actionable Advice */}
        {activeTab === 'advice' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
            {/* Advice 1 */}
            <div className="p-5 bg-orange-50/30 border border-orange-100/50 rounded-2xl flex flex-col gap-3">
              <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
                <UserX className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-semibold text-slate-800">Đối phó phụ huynh khó tính</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{actionableAdvice.difficultPersonalities}</p>
            </div>

            {/* Advice 2 */}
            <div className="p-5 bg-blue-50/30 border border-blue-100/50 rounded-2xl flex flex-col gap-3">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <FileQuestion className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-semibold text-slate-800">Khi gặp câu hỏi ngoài tài liệu</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{actionableAdvice.outOfDocument}</p>
            </div>

            {/* Advice 3 */}
            <div className="p-5 bg-emerald-50/30 border border-emerald-100/50 rounded-2xl flex flex-col gap-3">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-semibold text-slate-800">Khi chưa có thông tin phản hồi</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{actionableAdvice.missingInfo}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
