import { memo, useState, useCallback } from "react";
import { MessageCircle, X, Send, Loader } from "lucide-react";
import { Button } from "../ui/Button";

const ChatMessage = memo(({ message }) => {
  const isUser = message.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] p-3 rounded-2xl ${
          isUser
            ? "bg-emerald-600 text-white rounded-br-md"
            : "bg-white border border-slate-200 text-slate-800 rounded-bl-md"
        }`}
      >
        {message.text}
      </div>
    </div>
  );
});

ChatMessage.displayName = "ChatMessage";

export const ChatWidget = memo(
  ({ isOpen, onToggle, messages, onSendMessage, isLoading, messagesEndRef }) => {
    const [inputValue, setInputValue] = useState("");

    const handleSubmit = useCallback(
      (e) => {
        e.preventDefault();
        if (inputValue.trim() && !isLoading) {
          onSendMessage(inputValue);
          setInputValue("");
        }
      },
      [inputValue, isLoading, onSendMessage]
    );

    const handleKeyDown = useCallback(
      (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          handleSubmit(e);
        }
      },
      [handleSubmit]
    );

    return (
      <div className="fixed bottom-6 right-6 z-50">
        {/* Toggle button */}
        <Button
          variant="primary"
          size="icon"
          onClick={onToggle}
          className="rounded-full w-14 h-14 shadow-2xl"
          aria-label={isOpen ? "Fermer le chat" : "Ouvrir le chat"}
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </Button>

        {/* Chat panel */}
        {isOpen && (
          <div className="absolute bottom-16 right-0 w-[85vw] max-w-[350px] bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col h-[500px] animate-slide-up">
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 p-4 text-white">
              <h3 className="font-bold text-lg">Coach Vitalite</h3>
              <p className="text-emerald-200 text-xs">Posez-moi vos questions !</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 custom-scrollbar">
              {messages.map((message, index) => (
                <ChatMessage key={index} message={message} />
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-bl-md">
                    <Loader className="h-4 w-4 animate-spin text-emerald-600" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-slate-200 flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Votre message..."
                className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                disabled={isLoading}
              />
              <Button
                type="submit"
                variant="primary"
                size="icon"
                disabled={!inputValue.trim() || isLoading}
                className="rounded-xl"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        )}
      </div>
    );
  }
);

ChatWidget.displayName = "ChatWidget";
