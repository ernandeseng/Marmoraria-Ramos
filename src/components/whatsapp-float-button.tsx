type WhatsAppFloatButtonProps = {
  phoneNumber: string;
};

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 32 32" {...props}>
      <path
        d="M16 2.5A13.5 13.5 0 0 0 2.5 16a13.5 13.5 0 0 0 13.5 13.5c2.73 0 5.3-1 7.3-2.6L32 29.5l-2.6-6.2c1.6-2 2.6-4.57 2.6-7.3A13.5 13.5 0 0 0 16 2.5zm7.6 17.5c-.38.88-2.6 1.8-3.46 1.8-1 0-1.84-.6-2.52-1.2l-3-3.64c-.65-.8-1.4-1.73-1.4-1.73s-.43-.5-.16-1c.23-.44.5-.58.7-.58.22 0 .44.04.62.08.2.04.45.54.45.54s.3 1.2.34 1.28c.04.1.04.2-.05.3l-.3.34c-.1.1-.1.2.02.4l1 1.2c.42.5 1.1 1.4 2.2 2.05.9.52 1.2.4 1.4.2l.2-.24c.1-.12.2-.2.3-.1l1.5.9c.1.08.2.2.2.3s-.02 1.4-.2 1.7z"
        fill="currentColor"
      />
    </svg>
);


export default function WhatsAppFloatButton({ phoneNumber }: WhatsAppFloatButtonProps) {
  const whatsappLink = `https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=Ol%C3%A1!%20Gostaria%20de%20fazer%20um%20or%C3%A7amento.`;

  return (
    <>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar via WhatsApp"
        className="fixed bottom-5 right-5 z-[9999] w-[60px] h-[60px] bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg transform hover:scale-110 transition-transform duration-300 animate-pulse-whatsapp"
      >
        <WhatsAppIcon className="w-[30px] h-[30px]" />
      </a>
      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 8px 24px rgba(37, 211, 102, 0.4);
          }
        }
        .animate-pulse-whatsapp {
          animation: pulse 2s infinite;
        }
      `}</style>
    </>
  );
}
