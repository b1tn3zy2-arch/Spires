import { useEffect } from 'react';
import ContactForm from './ContactForm';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FeedbackModal({ isOpen, onClose }: FeedbackModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-5"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative w-full max-w-[817px] flex flex-col items-center p-10 lg:p-[40px_60px] gap-10 rounded-[20px]"
        style={{
          background: 'linear-gradient(254.94deg, #99B9CA -44.31%, #003E60 90.72%)',
        }}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-[40px] right-[60px] w-6 h-6 flex items-center justify-center"
          aria-label="Close"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="5.5" y="4" width="2" height="20" rx="1" fill="white" transform="rotate(45 5.5 4)" />
            <rect x="4" y="18.5" width="2" height="20" rx="1" fill="white" transform="rotate(-45 4 18.5)" />
          </svg>
        </button>

        {/* Title & description */}
        <div className="flex flex-col items-center gap-[10px] w-full max-w-[697px]">
          <h2 className="font-heading text-[40px] leading-[100%] text-white uppercase text-center">
            Any other questions?
          </h2>
          <p className="text-white text-[16px] leading-[120%] text-center max-w-[570px]">
            Fill out the form, and our specialist will answer any questions about the SP!RES technology, the cost of the equipment, or the terms of cooperation.
          </p>
        </div>

        {/* Form */}
        <div className="w-full max-w-[697px]">
          <ContactForm
            variant="dark"
            showMessage={false}
            showConsent={true}
          />
        </div>
      </div>
    </div>
  );
}
