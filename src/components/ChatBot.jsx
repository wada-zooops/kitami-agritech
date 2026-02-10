import React, { useState, useEffect, useRef } from 'react';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, role: 'bot', text: 'こんにちは！モックのチャットボットです。何を手伝いましょうか？' }
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (isOpen) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;
    const userMsg = { id: Date.now(), role: 'user', text };
    setMessages((m) => [...m, userMsg]);
    setInput('');

    // モックの返信を生成して遅延で追加
    const reply = generateMockReply(text);
    setTimeout(() => {
      setMessages((m) => [...m, { id: Date.now() + 1, role: 'bot', text: reply }]);
    }, 600 + Math.random() * 600);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const generateMockReply = (text) => {
    const t = text.toLowerCase();
    if (t.includes('こんにちは') || t.includes('hello')) return 'こんにちは！今日はどんな課題がありますか？';
    if (t.includes('天気')) return 'モック情報: 今日は晴れの予報です。';
    if (t.includes('価格') || t.includes('値段')) return 'モック情報: 参考価格は地域や作物で変わります。';
    if (t.includes('ありがとう')) return 'どういたしまして！ほかに質問はありますか？';
    return '申し訳ありません、これはモックです。本物のAIをつなげる準備ができます。';
  };

  // 開閉トグルのハンドラ
  const toggleOpen = () => setIsOpen((v) => !v);

  return (
    <>
      {!isOpen && (
        <div className="fixed right-6 bottom-6 z-50">
          <button
            onClick={() => { setIsOpen(true); setTimeout(() => textareaRef.current?.focus(), 50); }}
            aria-label="チャットを開く"
            className="w-12 h-12 rounded-full bg-emerald-600 text-white shadow-lg flex items-center justify-center"
          >
            💬
          </button>
        </div>
      )}

      {isOpen && (
        <div className="fixed right-6 bottom-6 w-80 max-w-full z-50">
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
            <div
              className="px-4 py-3 bg-gradient-to-r from-emerald-600 to-lime-600 text-white cursor-pointer"
              onClick={toggleOpen}
              role="button"
              aria-expanded={isOpen}
            >
              <div className="flex items-center justify-between">
                <div className="font-bold">チャットボット（モック）</div>
                <div className="text-xs opacity-90">クリックで閉じる</div>
              </div>
            </div>

            <div className="p-3 h-56 overflow-y-auto bg-gray-50">
              {messages.map((m) => (
                <div key={m.id} className={`mb-3 flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`${m.role === 'user' ? 'bg-emerald-600 text-white' : 'bg-white text-gray-800'} max-w-[80%] p-2.5 rounded-lg shadow-sm border`}> 
                    <div className="text-sm whitespace-pre-wrap">{m.text}</div>
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="p-3 border-t bg-white">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                rows={2}
                placeholder="メッセージを入力（Enterで送信）"
                className="w-full resize-none border rounded-md p-2 text-sm"
              />
              <div className="flex items-center justify-end mt-2">
                <button onClick={sendMessage} className="px-3 py-1.5 bg-emerald-600 text-white rounded-md text-sm">送信</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
