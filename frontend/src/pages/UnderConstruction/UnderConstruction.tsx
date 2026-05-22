import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { getSiteSettings } from '../../api/endpoints';

export default function UnderConstruction() {
  const { t } = useTranslation();
  const { data: settings } = useQuery({
    queryKey: ['siteSettings'],
    queryFn: getSiteSettings,
    staleTime: 0,
  });

  return (
    <div className="relative min-h-screen bg-cover bg-center flex"
      style={{ backgroundImage: "url('/Rectangle 5.png')" }}>
      {/* Logo only - no menu, no lang switcher */}
      <div className="absolute top-10 left-[74px]">
        <img src={settings?.logo || '/logo.png'} alt="Spires" className="w-[238px] h-[61px]" />
      </div>

      {/* Center block */}
      <div className="flex items-center justify-center w-full px-5">
        <div className="bg-[#EBEFF2] rounded-[20px] p-10 lg:p-[40px_60px] max-w-[1090px] w-full flex flex-col gap-10">
          <h1 className="font-heading text-[64px] leading-[100%] uppercase text-[#333]">
            {settings?.under_construction_heading || t('under_construction.heading')}
          </h1>
          <div className="flex flex-col gap-5">
            <p className="text-[#333] text-[20px] leading-[120%]">
              {settings?.under_construction_text || t('under_construction.text1')}
            </p>
            <p className="text-[#333] text-[20px] leading-[120%]">
              {t('under_construction.text2')}
            </p>
          </div>

          <div className="flex flex-col gap-[10px]">
            <h3 className="font-heading text-[32px] leading-[100%] text-[#333] uppercase">
              {t('under_construction.contacts')}
            </h3>
            <div className="flex flex-col sm:flex-row gap-[60px]">
              <div className="flex flex-col gap-[10px]">
                <p className="text-[20px] leading-[120%] text-[#333]">{settings?.uc_contact_name || t('under_construction.name')}</p>
                <p className="text-[20px] leading-[120%] text-[#333]">{settings?.uc_contact_role || t('under_construction.role')}</p>
              </div>
              <div className="flex flex-col gap-[10px]">
                <p className="text-[20px] leading-[120%] text-[#333]">{settings?.uc_contact_phone_1 || t('under_construction.phone1')}</p>
                <p className="text-[20px] leading-[120%] text-[#333]">{settings?.uc_contact_phone_2 || t('under_construction.phone2')}</p>
              </div>
              <div className="flex flex-col gap-[10px]">
                <p className="text-[20px] leading-[120%] text-[#333]">{settings?.uc_contact_email_1 || t('under_construction.email1')}</p>
                <p className="text-[20px] leading-[120%] text-[#333]">{settings?.uc_contact_email_2 || t('under_construction.email2')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
