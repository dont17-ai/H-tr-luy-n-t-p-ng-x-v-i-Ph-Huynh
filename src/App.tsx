import React, { useState, useEffect } from 'react';
import { BookOpen, Brain, Sparkles, MessageSquare, AlertCircle, RefreshCw, RefreshCcw } from 'lucide-react';
import { DocumentFile, SessionConfig, Message, EvaluationReport } from './types';
import DocumentUpload from './components/DocumentUpload';
import ConfigPanel from './components/ConfigPanel';
import ChatFrame from './components/ChatFrame';
import EvaluationDashboard from './components/EvaluationDashboard';

const DEFAULT_CONFIG: SessionConfig = {
  role: 'parent',
  personalities: ['Khó tính', 'Lo lắng'],
  difficulty: 'medium',
};

export default function App() {
  // --- States ---
  const [documents, setDocuments] = useState<DocumentFile[]>([]);
  const [config, setConfig] = useState<SessionConfig>(DEFAULT_CONFIG);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isSessionActive, setIsSessionActive] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [evaluation, setEvaluation] = useState<EvaluationReport | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // --- LocalStorage Integration ---
  useEffect(() => {
    try {
      const storedDocs = localStorage.getItem('schoolcomm_documents');
      if (storedDocs) setDocuments(JSON.parse(storedDocs));

      const storedConfig = localStorage.getItem('schoolcomm_config');
      if (storedConfig) setConfig(JSON.parse(storedConfig));

      const storedMessages = localStorage.getItem('schoolcomm_messages');
      if (storedMessages) setMessages(JSON.parse(storedMessages));

      const storedActive = localStorage.getItem('schoolcomm_active');
      if (storedActive) setIsSessionActive(JSON.parse(storedActive));

      const storedEval = localStorage.getItem('schoolcomm_evaluation');
      if (storedEval) setEvaluation(JSON.parse(storedEval));
    } catch (err) {
      console.error('Error loading data from LocalStorage:', err);
    }
  }, []);

  // Save states to LocalStorage
  useEffect(() => {
    localStorage.setItem('schoolcomm_documents', JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem('schoolcomm_config', JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    localStorage.setItem('schoolcomm_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('schoolcomm_active', JSON.stringify(isSessionActive));
  }, [isSessionActive]);

  useEffect(() => {
    localStorage.setItem('schoolcomm_evaluation', JSON.stringify(evaluation));
  }, [evaluation]);

  // --- Handlers ---
  const handleStartSession = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    setEvaluation(null);
    setMessages([]);

    try {
      // Setup initial call to start the roleplay chat
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: 'Xin chào, vui lòng bắt đầu cuộc trò chuyện đóng vai nhân vật của bạn và đưa ra câu hỏi hoặc tình huống đầu tiên tương ứng với nét tính cách.',
          history: [],
          config,
          documents,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Lỗi khởi chạy phòng hội thoại.');
      }

      const data = await response.json();

      const firstMessage: Message = {
        id: Math.random().toString(36).substring(2, 9),
        sender: 'assistant',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages([firstMessage]);
      setIsSessionActive(true);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Không thể bắt đầu phiên luyện tập. Vui lòng kiểm tra lại cấu hình hoặc API Key.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (text: string) => {
    if (isLoading) return;
    setIsLoading(true);
    setErrorMsg(null);

    const userMsg: Message = {
      id: Math.random().toString(36).substring(2, 9),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);

    try {
      // Send chat context to Gemini
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: text,
          history: messages, // Send history *before* this user message to avoid duplicate appending inside the server logic
          config,
          documents,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Lỗi tạo câu trả lời từ nhân vật mô phỏng.');
      }

      const data = await response.json();

      const assistantMsg: Message = {
        id: Math.random().toString(36).substring(2, 9),
        sender: 'assistant',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages([...updatedMessages, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Không thể tạo phản hồi từ đối tác. Vui lòng thử lại.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEndSession = async () => {
    if (messages.length < 2) {
      setErrorMsg('Vui lòng thực hiện ít nhất 1 lượt đối thoại trước khi kết thúc.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setIsSessionActive(false);

    try {
      const response = await fetch('/api/evaluation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          history: messages,
          config,
          documents,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Lỗi tạo báo cáo phân tích đánh giá.');
      }

      const data = await response.json();
      setEvaluation(data.report);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(`Không thể phân tích phiên giao tiếp: ${err.message || 'Lỗi bất ngờ'}`);
      // Keep session active if evaluation failed so the user doesn't lose the chat
      setIsSessionActive(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetSession = () => {
    setMessages([]);
    setIsSessionActive(false);
    setEvaluation(null);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-blue-100 selection:text-blue-900" id="app-root-container">
      {/* Top Banner Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 sticky top-0 z-40 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
          <h1 className="text-base sm:text-lg font-semibold tracking-tight text-slate-800">
            EDU-SIM <span className="text-slate-400 font-normal">| Giao tiếp Sư phạm &amp; Học đường</span>
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-100/60 px-3 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            Đã kết nối Gemini 2.5 Flash
          </div>
        </div>
      </header>

      {/* Main Workspace Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Configurations & Knowledge Base */}
          <section className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-24">
            {/* Instruction Banner Card */}
            <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200">
              <span className="text-[9px] font-extrabold tracking-widest text-blue-600 uppercase block mb-1">Cách hoạt động</span>
              <h3 className="text-sm font-bold text-slate-800">Luyện ứng xử sư phạm</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Tải lên quy định học phí, thông báo của trường, sau đó tùy biến vai đóng vai để bắt đầu luyện tập hội thoại. Khi hoàn tất, nhận phân tích chi tiết về thái độ, sự thấu cảm và độ chuẩn xác tri thức.
              </p>
            </div>

            {/* Config Panel */}
            <ConfigPanel
              config={config}
              onChange={setConfig}
              isSessionActive={isSessionActive}
            />

            {/* Document Upload Area */}
            <DocumentUpload
              documents={documents}
              onDocumentsChange={setDocuments}
            />
          </section>

          {/* Right Column: Chat Screen or Evaluation Dashboard */}
          <section className="lg:col-span-8">
            {evaluation ? (
              <EvaluationDashboard
                report={evaluation}
                config={config}
                onReset={handleResetSession}
              />
            ) : (
              <ChatFrame
                messages={messages}
                isSessionActive={isSessionActive}
                isLoading={isLoading}
                config={config}
                documents={documents}
                onStartSession={handleStartSession}
                onEndSession={handleEndSession}
                onSendMessage={handleSendMessage}
                errorMsg={errorMsg}
              />
            )}
          </section>
        </div>
      </main>

      {/* Footer Info */}
      <footer className="border-t border-slate-200 bg-white py-8 mt-16 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-semibold text-slate-700">Công cụ Đào tạo Năng lực Sư phạm ảo — SchoolComm Coach</p>
          <p className="mt-1">Dữ liệu hội thoại được lưu trữ cục bộ bảo mật trên trình duyệt của bạn (LocalStorage).</p>
        </div>
      </footer>
    </div>
  );
}
