import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/916386715949"
      target="_blank"
      rel="noreferrer"
      className="
      fixed
      bottom-6
      right-6
      bg-green-500
      text-white
      p-4
      rounded-full
      shadow-lg
      z-50
      "
    >
      <FaWhatsapp size={30} />
    </a>
  );
};

export default WhatsAppButton;