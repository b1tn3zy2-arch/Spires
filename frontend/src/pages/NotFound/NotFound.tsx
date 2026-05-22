import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ContactSection from '../../components/ContactSection';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFEFF]">
      <div className="flex-1 w-full px-5 xl:px-[130px] pt-[107px] pb-20">
        <span className="text-[#99A3AA] text-[14px] leading-[17px]">
          [ Main - 404 ]
        </span>

        <div className="flex flex-col lg:flex-row gap-5 mt-[77px]">
          {/* Left - 404 block */}
          <div className="bg-[#EBEFF2] rounded-[20px] p-[40px_60px] flex flex-col gap-10 lg:w-[960px]">
            <div className="flex flex-col gap-5">
              <h1 className="font-heading text-[128px] leading-[100%] uppercase text-dark">
                {t('not_found.title')}
              </h1>
              <p className="text-[20px] leading-[120%] text-dark">
                {t('not_found.text')}
              </p>
            </div>
            <div className="flex flex-row gap-5">
              <Link to="/contacts" className="inline-flex items-center px-[60px] py-5 bg-[#FD9D00] text-white rounded-[10px] text-[16px] hover:brightness-110 transition-all">
                {t('home.cta')}
              </Link>
              <Link to="/" className="inline-flex items-center px-[60px] py-5 border border-[#99A3AA] text-[#99A3AA] rounded-[10px] text-[16px] hover:bg-[#99A3AA] hover:text-white transition-all">
                {t('not_found.back_home')}
              </Link>
            </div>
          </div>

          {/* Right - image */}
          <div className="lg:w-[680px] h-[506px] rounded-[20px] overflow-hidden bg-[#EBEFF2]">
            <svg className="w-full h-full text-[#99A3AA]/20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
          </div>
        </div>
      </div>
      <ContactSection />
    </div>
  );
}
