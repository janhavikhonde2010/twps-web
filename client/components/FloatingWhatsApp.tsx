import { useState } from "react";
import { X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const FloatingWhatsApp = () => {
  const [isVisible, setIsVisible] = useState(true);
  const whatsappNumber = "919156373983";
  const defaultMessage = "Hi, I want to learn more about The Wise Parrot!";

  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {/* WhatsApp Floating Button */}
      <div className="relative group">

        {/* Brand logo next to WhatsApp button */}
        <button
          onClick={handleWhatsAppClick}
          className="absolute right-0 -top-16 w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden ring-2 ring-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white"
          aria-label="Open WhatsApp via brand logo"
        >
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2F02ff114fe82e48cbaef49ec14fc94ba2?format=webp&width=800"
            alt="The Wise Parrot"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </button>


        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute -top-2 -right-2 bg-gray-500 hover:bg-gray-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          aria-label="Close"
        >
          <X className="h-3 w-3" />
        </button>

        {/* Tooltip */}
        <div className="absolute bottom-full left-0 mb-2 px-3 py-1 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
          Chat with us on WhatsApp
          <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
        </div>

        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>

      </div>
    </div>
  );
};

export default FloatingWhatsApp;
