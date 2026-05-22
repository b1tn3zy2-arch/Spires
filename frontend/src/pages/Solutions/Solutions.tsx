import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import FadeInView from '../../components/FadeInView';
import ContactSection from '../../components/ContactSection';
import { useTranslation } from 'react-i18next';
import { getSolutions, getSiteSettings } from '../../api/endpoints';
import type { Solution } from '../../types';

export default function Solutions() {
  const { t } = useTranslation();
  const { data: solutions } = useQuery({
    queryKey: ['solutions'],
    queryFn: getSolutions,
    staleTime: 0,
  });
  const { data: settings } = useQuery({
    queryKey: ['siteSettings'],
    queryFn: getSiteSettings,
    staleTime: 0,
  });

  const items: Solution[] = solutions ?? [];

  return (
    <main className="bg-[#FDFEFF]">
      {/* Breadcrumb */}
      <div className="w-full px-5 xl:px-[130px] pt-[107px]">
        <span className="text-[#99A3AA] text-[14px] leading-[17px]">{t('solutions_page.breadcrumb')}</span>
      </div>

      {/* Title */}
      <section className="mt-[77px]">
        <div className="w-full px-5 xl:px-[130px]">
          <FadeInView>
            <h1 className="font-heading text-[64px] leading-[100%] text-[#333] uppercase max-w-[1240px]">
              {settings?.solutions_page_title || t('solutions_page.title')}
            </h1>
          </FadeInView>
        </div>
      </section>

      {/* Solutions grid */}
      <section className="mt-[60px] pb-[168px]">
        <div className="w-full px-5 xl:px-[130px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((item, i) => (
              <FadeInView key={item.id || i} delay={i * 0.1}>
                <div className="bg-[#EBEFF2] rounded-[20px] p-5 flex flex-col gap-5 h-[259px] justify-between">
                  <div className="flex flex-col gap-5">
                    <h3 className="font-heading text-[32px] leading-[100%] uppercase text-dark">
                      {item.title}
                    </h3>
                    <p className="text-[18px] leading-[120%] text-dark line-clamp-4">
                      {item.description}
                    </p>
                  </div>
                  <Link
                    to={`/solutions/${item.slug}`}
                    className="inline-flex items-center justify-center px-[60px] py-5 border border-[#99A3AA] text-[#99A3AA] rounded-[10px] text-[16px] leading-[120%] w-fit hover:bg-[#99A3AA] hover:text-white transition-all"
                  >
                    {t('home.cases_detail')}
                  </Link>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
