import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Shield, Compass, MessageSquare, AlertCircle, RefreshCw, ZapOff, CheckCircle } from 'lucide-react';
import { Message, SessionConfig, ROLE_LABELS, DocumentFile } from '../types';

interface ChatFrameProps {
  messages: Message[];
  isSessionActive: boolean;
  isLoading: boolean;
  config: SessionConfig;
  documents: DocumentFile[];
  onStartSession: () => void;
  onEndSession: () => void;
  onSendMessage: (text: string) => void;
  errorMsg: string | null;
}

export default function ChatFrame({
  messages,
  isSessionActive,
  isLoading,
  config,
  documents,
  onStartSession,
  onEndSession,
  onSendMessage,
  errorMsg,
}: ChatFrameProps) {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading || !isSessionActive) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const getDifficultyBadge = (diff: string) => {
    switch (diff) {
      case 'easy':
        return <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-green-100 text-green-800">Dễ</span>;
      case 'medium':
        return <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-amber-100 text-amber-800">Trung bình</span>;
      case 'hard':
        return <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-orange-100 text-orange-800">Khó</span>;
      case 'expert':
        return <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-red-100 text-red-800">Chuyên gia</span>;
      default:
        return null;
    }
  };

  const getRoleEmoji = (role: string) => {
    switch (role) {
      case 'parent':
        return '👩‍👦';
      case 'student':
        return '🎒';
      case 'grandparent':
        return '👵';
      case 'guardian':
        return '👨‍💼';
      default:
        return '👤';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col h-[600px]" id="chat-frame-section">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 bg-slate-50/50 rounded-t-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-xl shrink-0 shadow-2xs">
            {isSessionActive ? getRoleEmoji(config.role) : '🏫'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-slate-800 text-sm sm:text-base">
                {isSessionActive ? `${ROLE_LABELS[config.role]} mô phỏng` : 'Phòng luyện tập giao tiếp'}
              </h3>
              {isSessionActive && getDifficultyBadge(config.difficulty)}
            </div>
            <p className="text-xs text-slate-500 truncate max-w-[220px] sm:max-w-md">
              {isSessionActive
                ? `Tính cách: ${config.personalities.join(', ') || 'Thông thường'}`
                : 'Cơ hội tuyệt vời để cải thiện kỹ năng ứng xử sư phạm'}
            </p>
          </div>
        </div>

        {/* Start/Stop Button */}
        <div>
          {isSessionActive ? (
            <button
              onClick={onEndSession}
              disabled={isLoading || messages.length < 2}
              className="px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 disabled:bg-slate-300 rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <ZapOff className="w-3.5 h-3.5" />
              Kết thúc &amp; Đánh giá
            </button>
          ) : (
            <button
              onClick={onStartSession}
              disabled={isLoading}
              className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-all hover:shadow-md cursor-pointer flex items-center gap-1.5"
            >
              <Compass className="w-3.5 h-3.5" />
              Bắt đầu luyện tập
            </button>
          )}
        </div>
      </div>

      {/* Message Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/20">
        {!isSessionActive ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 max-w-sm mx-auto">
            <div className="p-4 bg-blue-50/50 text-blue-600 rounded-full mb-4">
              <MessageSquare className="w-8 h-8 stroke-[1.5]" />
            </div>
            <h4 className="text-sm font-semibold text-slate-800">Chọn cấu hình và bấm Bắt đầu</h4>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Gemini sẽ lập tức đóng vai theo thiết lập, sử dụng kho tài liệu bạn tải lên làm căn cứ tranh luận thực tế. Hãy nỗ lực trả lời khôn khéo và đồng cảm nhất!
            </p>
            {documents.length === 0 && (
              <div className="mt-4 p-3 bg-amber-50 rounded-xl text-[10px] text-amber-700 flex items-start gap-1.5 text-left border border-amber-100">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Bạn chưa tải lên tài liệu nào. Phiên luyện tập vẫn có thể chạy, nhưng khuyến nghị tải tài liệu lên để Gemini có căn cứ đánh giá chính xác câu trả lời của bạn.</span>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4 min-h-full flex flex-col justify-end">
            {messages.length === 0 && !isLoading && (
              <div className="text-center py-6 text-slate-400 text-xs">
                Đang khởi tạo nhân vật mô phỏng...
              </div>
            )}

            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}
                >
                  {/* Profile Picture */}
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs shrink-0 shadow-2xs border ${
                      isUser
                        ? 'bg-blue-600 border-blue-700 text-white'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    {isUser ? '🏫' : getRoleEmoji(config.role)}
                  </div>

                  {/* Bubble Container */}
                  <div className={`flex flex-col max-w-[80%] ${isUser ? 'items-end' : 'items-start'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold text-slate-500">
                        {isUser ? 'Bạn (Giáo viên)' : ROLE_LABELS[config.role]}
                      </span>
                      <span className="text-[9px] text-slate-400">{msg.timestamp}</span>
                    </div>

                    <div
                      className={`p-3 rounded-2xl text-sm leading-relaxed shadow-3xs ${
                        isUser
                          ? 'bg-blue-600 text-white rounded-tr-none'
                          : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-xs shrink-0">
                  {getRoleEmoji(config.role)}
                </div>
                <div className="flex flex-col items-start max-w-[80%]">
                  <div className="flex items-center gap-1.5 mb-1">
                     <span className="text-[10px] font-bold text-slate-500">
                      {ROLE_LABELS[config.role]}
                    </span>
                    <span className="text-[9px] text-blue-600 animate-pulse font-medium">đang suy nghĩ...</span>
                  </div>
                  {/* Typing Dots animation */}
                  <div className="p-3 bg-white border border-slate-200 rounded-2xl rounded-tl-none flex items-center gap-1 shadow-3xs">
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Section */}
      <div className="p-4 border-t border-slate-200 bg-white rounded-b-2xl">
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={!isSessionActive || isLoading}
            placeholder={
              isSessionActive
                ? 'Nhập câu trả lời của bạn với vai trò Giáo viên...'
                : 'Vui lòng nhấn nút Bắt đầu luyện tập ở trên'
            }
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
          />
          <button
            type="submit"
            disabled={!isSessionActive || isLoading || !inputText.trim()}
            className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-400 shadow-xs hover:shadow-md transition-all cursor-pointer flex items-center justify-center shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {errorMsg && (
          <div className="mt-2.5 p-2.5 bg-red-50 text-red-700 rounded-lg text-xs flex items-center gap-1.5 border border-red-100">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {isSessionActive && (
          <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400 px-1">
            <span className="flex items-center gap-1 font-medium">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
              Lượt thoại: {messages.filter((m) => m.sender === 'user').length}
            </span>
            <span>Gợi ý: Trả lời khéo léo bám sát tài liệu và thể hiện sự đồng cảm</span>
          </div>
        )}
      </div>
    </div>
  );
}
