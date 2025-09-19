import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppAlert = () => {
  const [showAlert, setShowAlert] = useState(false);
  const [alertCount, setAlertCount] = useState(0);
  const [isAlertActive, setIsAlertActive] = useState(true);
  const whatsappNumber = "919156373983";

  const showWhatsAppAlert = () => {
    if (!isAlertActive) return;
    setShowAlert(true);
    setAlertCount(prev => prev + 1);
    
    // Auto-hide after 8 seconds
    setTimeout(() => {
      setShowAlert(false);
    }, 8000);
  };

  const handleChatNow = () => {
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hi, I want to talk to your The Wise Parrot assistant!`;
    window.open(whatsappUrl, "_blank");
    setShowAlert(false);
  };

  const handleClose = () => {
    setShowAlert(false);
    setIsAlertActive(false);
  };

  useEffect(() => {
    if (!isAlertActive) return;

    // Show alert only once after 15 seconds
    const initialTimer = setTimeout(() => {
      showWhatsAppAlert();
      setIsAlertActive(false); // Disable after showing once
    }, 15000);

    return () => {
      clearTimeout(initialTimer);
    };
  }, [isAlertActive]);


  if (!showAlert) return null;

  return (
    <div className="fixed top-4 right-4 z-[9999] w-full max-w-md px-4 sm:px-0">
      <div 
        className="bg-white rounded-xl shadow-2xl border border-gray-200 p-6 animate-in slide-in-from-top duration-500"
        style={{
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
        }}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1"
          title="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
            <FaWhatsapp className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Talk To Your Wise Parrot</h3>
            <p className="text-sm text-gray-600">Available 24/7 on WhatsApp</p>
          </div>
        </div>

        {/* Content */}
        <p className="text-gray-700 mb-4 text-sm leading-relaxed">
          Get instant answers and personalized solutions from our smart The Wise Parrot assistant. 
          Ask anything about our services!
        </p>

        {/* Action buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleChatNow}
            className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-4 py-2.5 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 transform hover:scale-105"
          >
            <FaWhatsapp className="h-4 w-4" />
            Chat Now
          </button>
          <button
            onClick={() => setShowAlert(false)}
            className="px-4 py-2.5 text-gray-600 hover:text-gray-800 border border-gray-300 hover:border-gray-400 rounded-lg font-medium transition-colors duration-200"
          >
            Later
          </button>
        </div>

        {/* Small indicator */}
        <div className="mt-3 text-center">
          <span className="text-xs text-gray-500">
            💬 Powered by The Wise Parrot AI
          </span>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppAlert;
