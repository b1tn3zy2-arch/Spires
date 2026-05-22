import { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { PhoneIcon, EnvelopeIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { FaGoogle, FaTelegram, FaWhatsapp } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { labelKey: 'nav.technology', path: '/technology' },
  { labelKey: 'nav.solutions', path: '/solutions' },
  { labelKey: 'nav.materials', path: '/materials' },
  { labelKey: 'nav.training', path: '/training' },
  { labelKey: 'nav.cases', path: '/cases' },
  { labelKey: 'nav.contacts', path: '/contacts' },
  { labelKey: 'nav.articles', path: '/articles' },
];

export default function MobileMenu({ isOpen, onClose }: Props) {
  const { t } = useTranslation();
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <div
      className={`fixed inset-0 z-50 bg-white/95 backdrop-blur-md lg:hidden transition-all duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex justify-end p-4">
        <button onClick={onClose} className="p-2 text-[#000508]" aria-label="Close menu">
          <XMarkIcon className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex flex-col items-center gap-6 mt-10 px-6">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `text-xl font-normal text-[#000508] transition-colors hover:text-[#FD9D00] ${
                isActive ? 'text-[#FD9D00] font-semibold' : ''
              }`
            }
          >
            {t(item.labelKey)}
          </NavLink>
        ))}

        <div className="mt-8 w-full max-w-sm space-y-4">
          <a
            href="tel:+4963120561100"
            className="flex items-center justify-center gap-3 bg-[#EBEFF2] rounded-[10px] px-5 py-3 text-[#000508] text-[16px] hover:bg-[#FD9D00] hover:text-white transition-all"
          >
            <PhoneIcon className="w-5 h-5" />
            +49 631 20561-100
          </a>
          <a
            href="mailto:info@brawosystems.com"
            className="flex items-center justify-center gap-3 bg-[#EBEFF2] rounded-[10px] px-5 py-3 text-[#000508] text-[16px] hover:bg-[#FD9D00] hover:text-white transition-all"
          >
            <EnvelopeIcon className="w-5 h-5" />
            info@brawosystems.com
          </a>

          <div className="flex justify-center gap-4 mt-4">
            <a href="#" className="w-10 h-10 bg-[#EBEFF2] rounded-full flex items-center justify-center text-[#000508] hover:bg-[#FD9D00] hover:text-white transition-all" aria-label="Google">
              <FaGoogle className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-[#EBEFF2] rounded-full flex items-center justify-center text-[#000508] hover:bg-[#FD9D00] hover:text-white transition-all" aria-label="Telegram">
              <FaTelegram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-[#EBEFF2] rounded-full flex items-center justify-center text-[#000508] hover:bg-[#FD9D00] hover:text-white transition-all" aria-label="WhatsApp">
              <FaWhatsapp className="w-5 h-5" />
            </a>
          </div>

          <div className="flex justify-center mt-6">
            <LanguageSwitcher />
          </div>
        </div>
      </nav>
    </div>
  );
}
