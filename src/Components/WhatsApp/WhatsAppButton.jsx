import React from "react";
import "./WhatsApp.css";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  const phone = "918667491227"; // country code + number
  const url = `https://wa.me/${phone}`;

  return (
    <a
      href={url}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
};

export default WhatsAppButton;
