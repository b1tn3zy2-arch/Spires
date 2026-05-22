import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
import { FaGoogle, FaTelegram, FaWhatsapp } from 'react-icons/fa';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getSiteSettings } from '../../api/endpoints';
import LanguageSwitcher from './LanguageSwitcher';
import MobileMenu from './MobileMenu';

const navItems = [
  { labelKey: 'nav.technology', path: '/technology' },
  { labelKey: 'nav.solutions', path: '/solutions' },
  { labelKey: 'nav.materials', path: '/materials' },
  { labelKey: 'nav.training', path: '/training' },
  { labelKey: 'nav.cases', path: '/cases' },
  { labelKey: 'nav.contacts', path: '/contacts' },
  { labelKey: 'nav.articles', path: '/articles' },
];

export default function Header() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: settings } = useQuery({
    queryKey: ['siteSettings'],
    queryFn: getSiteSettings,
    staleTime: 300000,
  });

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 pt-[8px] ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-md'
            : 'bg-white shadow-sm'
        }`}
      >
        <div className="w-full px-5 xl:px-[130px]">
          <div className="flex items-end justify-between h-[47px]">
            {/* Logo */}
            <Link to="/" className="shrink-0">
              <img src={settings?.logo || '/logo.png'} alt="Spires" className="w-[183px] h-[47px]" />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-10 h-[31px]">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `relative text-[16px] font-normal text-[#000508] transition-colors duration-200 pt-3 ${
                      isActive
                        ? 'text-[#FD9D00] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#FD9D00]'
                        : 'hover:text-[#FD9D00] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#FD9D00] after:transition-all after:duration-300 hover:after:w-full'
                    }`
                  }
                >
                  {t(item.labelKey)}
                </NavLink>
              ))}
            </nav>

            {/* Desktop right block */}
            <div className="hidden lg:flex items-center gap-10 h-[44px]">
              {/* Phone + email */}
              <div className="flex items-center gap-[10px]">
                <a
                  href={`tel:${settings?.phone || '+4963120561100'}`}
                  className="flex items-center gap-[5px] bg-[#EBEFF2] rounded-[10px] px-5 py-[10px] text-[16px] text-[#000508] whitespace-nowrap hover:bg-[#FD9D00] hover:text-white transition-all w-[219px] h-[44px]"
                >
                  <PhoneIcon className="w-6 h-6 shrink-0" />
                  {settings?.phone || '+49 631 20561-100'}
                </a>
                <a
                  href={`mailto:${settings?.email || 'info@brawosystems.com'}`}
                  className="flex items-center gap-[5px] bg-[#EBEFF2] rounded-[10px] px-5 py-[10px] text-[16px] text-[#000508] whitespace-nowrap hover:bg-[#FD9D00] hover:text-white transition-all w-[259px] h-[44px]"
                >
                  <EnvelopeIcon className="w-6 h-6 shrink-0" />
                  {settings?.email || 'info@brawosystems.com'}
                </a>
              </div>

              {/* Social icons */}
              <div className="flex items-center gap-[10px]">
                <a href="#" className="w-[39px] h-[39px] bg-[#EBEFF2] rounded-full flex items-center justify-center text-[#000508] hover:bg-[#FD9D00] hover:text-white transition-all" aria-label="Google">
                  <FaGoogle className="w-5 h-5" />
                </a>
                <a href="#" className="w-[39px] h-[39px] bg-[#EBEFF2] rounded-full flex items-center justify-center text-[#000508] hover:bg-[#FD9D00] hover:text-white transition-all" aria-label="Telegram">
                  <FaTelegram className="w-5 h-5" />
                </a>
                <a href="#" className="w-[39px] h-[39px] bg-[#EBEFF2] rounded-full flex items-center justify-center text-[#000508] hover:bg-[#FD9D00] hover:text-white transition-all" aria-label="WhatsApp">
                  <FaWhatsapp className="w-5 h-5" />
                </a>
              </div>

              {/* Language switcher */}
              <LanguageSwitcher />
            </div>

            {/* Mobile burger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 -mr-2 text-[#000508]"
              aria-label="Toggle menu"
            >
              <div className="w-5 flex flex-col gap-1">
                <span
                  className={`block h-[1.5px] w-full bg-current rounded transition-all duration-300 ${
                    menuOpen ? 'rotate-45 translate-y-[2.5px]' : ''
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full bg-current rounded transition-all duration-300 ${
                    menuOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full bg-current rounded transition-all duration-300 ${
                    menuOpen ? '-rotate-45 -translate-y-[2.5px]' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-[87px]" />

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
