import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getDifferenceFeatures, getTechnologyDifferences, getSiteSettings } from '../../api/endpoints';
import ContactForm from '../../components/ContactForm';

export default function Differences() {
  const { t } = useTranslation();
  const { data: settings } = useQuery({ queryKey: ['siteSettings'], queryFn: getSiteSettings, staleTime: 0 });
  const { data: features } = useQuery({ queryKey: ['differenceFeatures'], queryFn: getDifferenceFeatures, staleTime: 0 });
  const { data: techDiffs } = useQuery({ queryKey: ['technologyDifferences'], queryFn: getTechnologyDifferences, staleTime: 0 });

  return (
    <main className="bg-[#FDFEFF]">
      <div className="w-full px-5 xl:px-[130px] pt-[107px]">
        <span className="text-[#99A3AA] text-[14px] leading-[17px]">{t('differences_page.breadcrumb')}</span>
      </div>

      {/* Hero with features */}
      <section className="mt-[77px]">
        <div className="w-full px-5 xl:px-[130px]">
          <div className="flex flex-col lg:flex-row gap-5">
            {/* Left - gradient block */}
            <div className="lg:w-[820px] rounded-[20px] p-10 flex flex-col gap-5"
              style={{ background: 'linear-gradient(254.94deg, #99B9CA -44.31%, #003E60 90.72%)' }}>
              <h1 className="font-heading text-[64px] leading-[100%] uppercase text-white">
                {settings?.differences_hero_title || t('differences_page.heading')}
              </h1>
              <p className="text-[18px] leading-[120%] text-white">
                {settings?.differences_hero_text || t('differences_page.text')}
              </p>
            </div>

            {/* Right - feature cards */}
            <div className="lg:w-[820px] flex flex-row flex-wrap gap-5 content-start">
              {features?.map((feat) => (
                <div key={feat.id} className={`bg-[#DCEDFF] rounded-[10px] p-5 flex flex-col justify-end gap-[10px] ${feat.is_wide ? 'w-full' : 'w-[400px]'} h-[120px]`}>
                  <h3 className="font-heading text-[32px] leading-[100%] uppercase text-dark">{feat.title}</h3>
                  <p className="text-[16px] leading-[120%] text-dark">{feat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology difference blocks */}
      {techDiffs && techDiffs.length > 0 && (
        <section className="mt-5 pb-[168px]">
          <div className="w-full px-5 xl:px-[130px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {techDiffs.map((tech) => (
                <div key={tech.id} className="bg-[#EBEFF2] rounded-[20px] flex flex-row">
                  <div className="flex-1 p-5 flex flex-col gap-5">
                    <span className="text-[#003E60] text-[16px] leading-[120%]">{tech.label}</span>
                    <h3 className="font-heading text-[32px] leading-[100%] uppercase text-dark">{tech.title}</h3>
                    <p className="text-[18px] leading-[120%] text-dark">{tech.description}</p>
                    {tech.benefits && tech.benefits.length > 0 && (
                      <div className="flex flex-col gap-5">
                        {tech.benefits.map((b) => (
                          <div key={b.id} className="flex flex-row items-center gap-[10px]">
                            <span className="w-3 h-3 rounded-full border-2 border-[#FD9D00] bg-[#FDFEFF] shrink-0" />
                            <span className="text-[18px] leading-[120%] text-dark">{b.text}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="w-[280px] shrink-0 rounded-r-[20px] overflow-hidden">
                    {tech.image ? (
                      <img src={tech.image} alt={tech.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-[#003E60]/10 flex items-center justify-center">
                        <svg className="w-16 h-16 text-[#003E60]/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7C5 4 4 5 4 7z" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactForm />
    </main>
  );
}
