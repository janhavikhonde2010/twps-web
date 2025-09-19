import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppWidget = () => {
  const [message, setMessage] = useState('');
  const whatsappNumber = '919156373983';

  const defaultMessage = "Hi! I'm interested in learning more about The Wise Parrot. Can you help me?";

  const handleSendMessage = () => {
    const messageToSend = message.trim() || defaultMessage;
    const encodedMessage = encodeURIComponent(messageToSend);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    setMessage('');
  };

  const quickMessages = [
    "I want to know about pricing",
    "Can you show me a demo?",
    "How does the AI chatbot work?",
    "I need help with integration"
  ];

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden mb-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4 text-white">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <FaWhatsapp className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-semibold">Chat with The Wise Parrot</h3>
            <p className="text-sm text-orange-100">Typically replies instantly</p>
          </div>
        </div>
      </div>

      {/* Chat Content */}
      <div className="p-4">
        {/* Welcome Message */}
        <div className="mb-4">
          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-3 mb-2 border-l-4 border-orange-500">
            <p className="text-sm text-gray-800">
              👋 Hi there! Welcome to The Wise Parrot.
            </p>
          </div>
          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-3 border-l-4 border-orange-500">
            <p className="text-sm text-gray-800">
              How can we help you today? Feel free to send us a message!
            </p>
          </div>
        </div>

        {/* Quick Reply Buttons */}
        <div className="space-y-2 mb-4">
          <p className="text-xs text-gray-500 font-medium">Quick replies:</p>
          {quickMessages.map((quickMsg, index) => (
            <button
              key={index}
              onClick={() => setMessage(quickMsg)}
              className="w-full text-left p-2 text-sm bg-orange-50 hover:bg-orange-100 rounded-lg border border-orange-200 transition-colors hover:border-orange-300"
            >
              {quickMsg}
            </button>
          ))}
        </div>

        {/* Message Input */}
        <div className="space-y-3">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message here..."
            className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 text-sm transition-all"
            rows={3}
          />
          
          <button
            onClick={handleSendMessage}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <Send className="h-4 w-4" />
            <span>Send to WhatsApp</span>
          </button>
        </div>

        {/* Footer Note */}
        <p className="text-xs text-gray-500 mt-3 text-center">
          You'll be redirected to WhatsApp to continue the conversation
        </p>
      </div>
    </div>
  );
};

export default WhatsAppWidget;
