import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import FadeInView from '../../components/FadeInView';
import ContactSection from '../../components/ContactSection';
import { getSiteSettings, getContactPhones, getContactEmails, getDistributors } from '../../api/endpoints';

export default function Contacts() {
  const { t } = useTranslation();

  const { data: settings } = useQuery({ queryKey: ['siteSettings'], queryFn: getSiteSettings, staleTime: 0 });
  const { data: phones } = useQuery({ queryKey: ['contactPhones'], queryFn: getContactPhones, staleTime: 0 });
  const { data: emails } = useQuery({ queryKey: ['contactEmails'], queryFn: getContactEmails, staleTime: 0 });
  const { data: distributors } = useQuery({ queryKey: ['distributors'], queryFn: getDistributors, staleTime: 0 });

  const sortedPhones = (phones ?? []).slice().sort((a, b) => a.order - b.order);
  const sortedEmails = (emails ?? []).slice().sort((a, b) => a.order - b.order);

  return (
    <main className="bg-[#FDFEFF]">
      {/* Breadcrumb */}
      <div className="w-full px-5 xl:px-[130px] pt-[107px]">
        <span className="text-[#99A3AA] text-[14px] leading-[17px]">{t('breadcrumb.home')} - {t('contacts_page.title')}</span>
      </div>

      {/* Hero */}
      <section className="mt-[77px]">
        <div className="w-full px-5 xl:px-[130px]">
          <FadeInView>
            <div className="grid lg:grid-cols-[819px_1fr] gap-5 items-start">
              {/* Left - Contact details */}
              <div className="flex flex-col gap-10">
                <h1 className="font-heading text-[64px] leading-[100%] text-[#333] uppercase max-w-[540px]">
                  {t('contacts_page.title')}
                </h1>

                {settings?.contacts_address && (
                  <div className="flex flex-col gap-[10px]">
                    <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">{t('contacts_page.address')}</h4>
                    <p className="text-[#333] text-[18px] leading-[120%]">{settings.contacts_address}</p>
                  </div>
                )}

                {sortedPhones.length > 0 && (
                  <div className="flex flex-col gap-[10px]">
                    <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">{t('contacts_page.phone')}</h4>
                    {sortedPhones.map((item) => (
                      <p key={item.id} className="text-[#333] text-[18px] leading-[120%]">
                        {item.label}: {item.phone}
                      </p>
                    ))}
                  </div>
                )}

                {sortedEmails.length > 0 && (
                  <div className="flex flex-col gap-[10px]">
                    <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">{t('contacts_page.email')}</h4>
                    {sortedEmails.map((item) => (
                      <p key={item.id} className="text-[#333] text-[18px] leading-[120%]">
                        {item.label}:{' '}
                        <a href={`mailto:${item.email}`} className="text-[#333] underline hover:text-[#003E60] transition-colors">
                          {item.email}
                        </a>
                      </p>
                    ))}
                  </div>
                )}

                {settings?.contacts_working_hours && (
                  <div className="flex flex-col gap-[10px]">
                    <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">{t('contacts_page.opening_hours')}</h4>
                    <p className="text-[#333] text-[18px] leading-[120%]">{settings.contacts_working_hours}</p>
                  </div>
                )}
              </div>

              {/* Right - Map */}
              <div
                className="w-full h-[576px] rounded-[20px] overflow-hidden bg-cover bg-center bg-[#EBEFF2]"
                style={settings?.map_embed_url ? { backgroundImage: `url('${settings.map_embed_url}')` } : undefined}
              />
            </div>
          </FadeInView>
        </div>
      </section>

      {/* Distributors */}
      <section className="mt-[94px]">
        <div className="w-full px-5 xl:px-[130px]">
          <FadeInView>
            <div className="bg-[#EBEFF2] rounded-[20px] flex flex-col items-center gap-10 py-10">
              <div className="flex flex-col gap-5 px-10 self-stretch">
                <span className="text-[#99A3AA] text-[14px] leading-[120%]">{t('contacts_page.distributors')}</span>
                <h2 className="font-heading text-[40px] leading-[100%] text-[#333] uppercase">
                  {t('contacts_page.distributors_title')}
                </h2>
                <p className="text-[#333] text-[16px] leading-[120%]">
                  {t('contacts_page.distributors_text')}
                </p>
              </div>

              <div className="flex flex-row flex-wrap gap-5 px-10">
                {(distributors ?? []).map((dist) => (
                  <div
                    key={dist.id}
                    className="w-[246px] h-[100px] rounded-[20px] bg-[#FDFEFF] bg-cover bg-center bg-no-repeat"
                    style={dist.logo ? { backgroundImage: `url('${dist.logo}')` } : undefined}
                  />
                ))}
              </div>
            </div>
          </FadeInView>
        </div>
      </section>

      <div className="mt-[94px]">
        <ContactSection />
      </div>
    </main>
  );
}
