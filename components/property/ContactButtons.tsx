'use client';

import { MessageCircle, Facebook, Phone } from 'lucide-react';

interface ContactButtonsProps {
  propertyTitle?: string;
  propertyUrl?: string;
  variant?: 'default' | 'sticky';
}

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '639XXXXXXXXX';
const MESSENGER = process.env.NEXT_PUBLIC_MESSENGER_USERNAME || 'regiecanete';
const AGENT_PHONE = process.env.NEXT_PUBLIC_AGENT_PHONE || '+63 9XX XXX XXXX';

export default function ContactButtons({
  propertyTitle,
  propertyUrl,
  variant = 'default',
}: ContactButtonsProps) {
  const message = propertyTitle
    ? `Hi Regie! I'm interested in the property: "${propertyTitle}". ${propertyUrl ? `\n${propertyUrl}` : ''}`
    : `Hi Regie! I'm interested in your properties. Can you help me?`;

  const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
  const fbUrl = `https://m.me/${MESSENGER}?text=${encodeURIComponent(message)}`;

  if (variant === 'sticky') {
    return (
      <div className="flex flex-col gap-3">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20c05c] text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
        >
          <MessageCircle size={20} />
          Chat on WhatsApp
        </a>
        <a
          href={fbUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 bg-[#0084FF] hover:bg-[#0076e5] text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
        >
          <Facebook size={20} />
          Message on Messenger
        </a>
        <a
          href={`tel:${AGENT_PHONE}`}
          className="flex items-center justify-center gap-3 bg-white hover:bg-neutral-50 text-brand-700 font-semibold py-3.5 px-6 rounded-xl transition-all duration-200 border border-neutral-200 hover:border-brand-300 hover:shadow-md"
        >
          <Phone size={18} />
          Call Now
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20c05c] text-white font-medium py-2.5 px-5 rounded-xl transition-all duration-200 text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5"
      >
        <MessageCircle size={17} />
        WhatsApp
      </a>
      <a
        href={fbUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 bg-[#0084FF] hover:bg-[#0076e5] text-white font-medium py-2.5 px-5 rounded-xl transition-all duration-200 text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5"
      >
        <Facebook size={17} />
        Messenger
      </a>
      <a
        href={`tel:${AGENT_PHONE}`}
        className="flex items-center gap-2.5 bg-white hover:bg-neutral-50 text-brand-700 font-medium py-2.5 px-5 rounded-xl transition-all duration-200 text-sm border border-neutral-200 hover:border-brand-300"
      >
        <Phone size={16} />
        Call
      </a>
    </div>
  );
}
