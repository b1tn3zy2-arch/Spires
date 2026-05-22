import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { cn } from '../../utils/cn';
import Button from '../../components/Button';
import ContactSection from '../../components/ContactSection';
import { useTranslation } from 'react-i18next';
import { getTechnologies, getOperatingConditions, getCompatibilities, getCertificates, getComparisonRows } from '../../api/endpoints';

export default function TechnologyPage() {
  const { t } = useTranslation();
  const [certPage, setCertPage] = useState(0);

  const { data: technologies } = useQuery({ queryKey: ['technologies'], queryFn: getTechnologies, staleTime: 0 });
  const { data: conditions } = useQuery({ queryKey: ['operatingConditions'], queryFn: getOperatingConditions, staleTime: 0 });
  const { data: compatibilities } = useQuery({ queryKey: ['compatibilities'], queryFn: getCompatibilities, staleTime: 0 });
  const { data: certificates } = useQuery({ queryKey: ['certificates'], queryFn: getCertificates, staleTime: 0 });
  const { data: comparisonRows } = useQuery({ queryKey: ['comparisonRows'], queryFn: getComparisonRows, staleTime: 0 });

  const tech = technologies && technologies.length > 0 ? technologies[0] : null;
  const certs = certificates || [];
  const maxCertPage = Math.max(0, Math.ceil(certs.length / 6) - 1);

  return (
    <main className="flex flex-col gap-5 w-full pb-10 bg-[#FDFEFF]">
      {/* Breadcrumb */}
      <div className="w-full px-5 xl:px-[130px] pt-8">
        <span className="text-[#99A3AA] text-[14px] leading-[17px]">{t('technology_page.breadcrumb')}</span>
      </div>

      {/* Hero */}
      <div className="w-full px-5 xl:px-[130px] flex flex-col gap-5">
        <div className="flex flex-col gap-5">
          <h1 className="font-heading text-[64px] leading-[100%] uppercase text-dark max-w-[1100px]">
            {tech?.title || t('technology_page.title')}
          </h1>
          <div className="flex flex-col gap-[10px] max-w-[1100px]">
            <p className="text-[18px] leading-[120%] text-dark">
              {tech?.description || t('technology_page.desc_1')}
            </p>
            {tech?.short_description && (
              <p className="text-[18px] leading-[120%] text-dark">
                {tech.short_description}
              </p>
            )}
          </div>
          <Button className="w-fit">{t('technology_page.cta')}</Button>
        </div>
      </div>

      {/* Images */}
      <div className="w-full px-5 xl:px-[130px]">
        <div className="flex flex-row gap-5 overflow-x-auto">
          <div className="w-[820px] h-[402px] rounded-[20px] overflow-hidden shrink-0 bg-[#EBEFF2]">
            {tech?.image && (
              <img src={tech.image} alt={tech.title} className="w-full h-full object-cover" />
            )}
          </div>
          <div className="w-[820px] h-[402px] rounded-[20px] overflow-hidden shrink-0 bg-[#EBEFF2]">
            {tech?.image_2 && (
              <img src={tech.image_2} alt={tech.title} className="w-full h-full object-cover" />
            )}
          </div>
          <div className="w-[820px] h-[402px] rounded-[20px] overflow-hidden shrink-0 bg-[#EBEFF2]">
            {tech?.image_3 && (
              <img src={tech.image_3} alt={tech.title} className="w-full h-full object-cover" />
            )}
          </div>
        </div>
      </div>

      {/* Stages */}
      {tech?.steps && tech.steps.length > 0 && (
        <div className="w-full px-5 xl:px-[130px]">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-5">
              <span className="text-[#99A3AA] text-[14px] leading-[120%]">{t('technology_page.stages_label')}</span>
              <h2 className="font-heading text-[40px] leading-[100%] uppercase text-dark">
                {t('technology_page.how_it_works')}
              </h2>
            </div>
            <div className="flex flex-row flex-wrap gap-5">
              {/* Stage 1 */}
              {tech.steps[0] && (
                <div className="bg-[#DCEDFF] rounded-[10px] p-5 flex flex-col gap-5 w-[540px] h-[209px]">
                  <div className="w-[39px] h-[39px] rounded-full bg-[#003E60] flex items-center justify-center shrink-0">
                    <span className="font-semibold text-[16px] leading-[19px] text-white">{tech.steps[0].order}</span>
                  </div>
                  <div className="flex flex-col gap-[10px]">
                    <h4 className="font-heading text-[24px] leading-[100%] uppercase text-dark">{tech.steps[0].title}</h4>
                    <p className="text-[16px] leading-[120%] text-dark">{tech.steps[0].description}</p>
                  </div>
                </div>
              )}
              {/* Stages image */}
              {tech.stages_image && (
                <div className="w-[1100px] h-[209px] rounded-[10px] overflow-hidden shrink-0">
                  <img src={tech.stages_image} alt="Stages" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
            <div className="flex flex-row flex-wrap gap-5">
              {tech.steps.slice(1).map((step) => (
                <div key={step.id} className="bg-[#DCEDFF] rounded-[10px] p-5 flex flex-col gap-5 w-[540px] h-[209px]">
                  <div className="w-[39px] h-[39px] rounded-full bg-[#003E60] flex items-center justify-center shrink-0">
                    <span className="font-semibold text-[16px] leading-[19px] text-white">{step.order}</span>
                  </div>
                  <div className="flex flex-col gap-[10px]">
                    <h4 className="font-heading text-[24px] leading-[100%] uppercase text-dark">{step.title}</h4>
                    <p className="text-[16px] leading-[120%] text-dark">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Conditions */}
      {conditions && conditions.length > 0 && (
        <div className="w-full px-5 xl:px-[130px]">
          <div className="flex flex-col items-center p-10 gap-10 rounded-[20px]"
            style={{ background: 'linear-gradient(254.94deg, #99B9CA -44.31%, #003E60 90.72%)' }}>
            <div className="flex flex-col items-center gap-5">
              <span className="text-[#EBEFF2] text-[14px] leading-[120%]">{t('technology_page.conditions_label')}</span>
              <h2 className="font-heading text-[40px] leading-[100%] uppercase text-white">{t('technology_page.conditions')}</h2>
              <p className="text-[18px] leading-[120%] text-white text-center">{t('technology_page.conditions_desc')}</p>
            </div>
            <div className="flex flex-row flex-wrap gap-5 justify-center">
              {conditions.map((c) => (
                <div key={c.id} className="bg-[#DCEDFF] rounded-[10px] p-5 flex flex-col justify-end gap-[10px] w-[330px] h-[180px]">
                  <h3 className="font-heading text-[32px] leading-[100%] uppercase text-dark">{c.title}</h3>
                  <p className="text-[16px] leading-[120%] text-dark">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Compatibility */}
      {compatibilities && compatibilities.length > 0 && (
        <div className="w-full px-5 xl:px-[130px]">
          <div className="flex flex-row gap-5">
            <div className="bg-[#EBEFF2] rounded-[20px] p-[40px_60px] flex flex-col gap-10 w-[540px] shrink-0">
              <div className="flex flex-col gap-5">
                <span className="text-[#99A3AA] text-[14px] leading-[120%]">{t('technology_page.compatibility_label')}</span>
                <h2 className="font-heading text-[40px] leading-[100%] uppercase text-dark">{t('technology_page.compatibility')}</h2>
                <p className="text-[16px] leading-[120%] text-dark">{t('technology_page.compatibility_desc')}</p>
              </div>
              <Button>{t('technology_page.consultation_cta')}</Button>
            </div>
            {compatibilities.map((c) => (
              <div key={c.id} className="bg-[#DCEDFF] rounded-[10px] p-5 flex flex-col gap-5 w-[260px] shrink-0">
                <div className="h-[222px] rounded-[5px] overflow-hidden bg-[#003E60]/10 flex items-center justify-center">
                  {c.image ? (
                    <img src={c.image} alt={c.diameter} className="w-full h-full object-cover" />
                  ) : (
                    <svg className="w-16 h-16 text-[#003E60]/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7C5 4 4 5 4 7z" />
                    </svg>
                  )}
                </div>
                <div className="flex flex-col gap-[10px]">
                  <h4 className="font-heading text-[24px] leading-[100%] uppercase text-dark">{c.diameter}</h4>
                  <p className="text-[16px] leading-[120%] text-dark">{c.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certificates */}
      {certs.length > 0 && (
        <div className="w-full px-5 xl:px-[130px]">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-5">
              <span className="text-[#99A3AA] text-[14px] leading-[120%]">{t('technology_page.certificates_label')}</span>
              <h2 className="font-heading text-[40px] leading-[100%] uppercase text-dark">{t('technology_page.certificates')}</h2>
            </div>
            <div className="flex flex-row gap-5 overflow-x-auto pb-4">
              {certs.slice(certPage * 6, certPage * 6 + 6).map((c) => (
                <div key={c.id} className="w-[260px] h-[324px] rounded-[10px] overflow-hidden shrink-0">
                  <img src={c.image} alt={c.title || `Certificate ${c.id}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="flex gap-[5px]">
              <button onClick={() => setCertPage(Math.max(0, certPage - 1))} className="w-6 h-6 bg-[#EBEFF2] rounded-[5px] flex items-center justify-center">
                <svg className="w-3 h-3 text-[#B2BABF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button onClick={() => setCertPage(Math.min(maxCertPage, certPage + 1))} className="w-6 h-6 bg-[#99B9CA] rounded-[5px] flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Comparison */}
      {comparisonRows && comparisonRows.length > 0 && (
        <div className="w-full px-5 xl:px-[130px]">
          <div className="bg-[#EBEFF2] rounded-[20px] p-10 flex flex-col gap-10">
            <div className="flex flex-col gap-5">
              <span className="text-[#99A3AA] text-[14px] leading-[120%]">{t('technology_page.comparison_label')}</span>
              <h2 className="font-heading text-[40px] leading-[100%] uppercase text-dark">{t('technology_page.comparison')}</h2>
              <p className="text-[16px] leading-[120%] text-dark">{t('technology_page.comparison_desc')}</p>
            </div>
            <div className="bg-white rounded-[20px] overflow-hidden">
              <div className="flex flex-row items-center gap-5 bg-[#DCEDFF] border-b border-[#F6FAFF]">
                <div className="w-[400px] px-5 py-5">
                  <h4 className="font-heading text-[24px] uppercase text-dark">{t('technology_page.comparison_criteria')}</h4>
                </div>
                <div className="flex-1 px-5 py-5 border-l border-[#F6FAFF]">
                  <h4 className="font-heading text-[24px] uppercase text-dark text-center">{t('technology_page.comparison_traditional')}</h4>
                </div>
                <div className="flex-1 px-5 py-5 border-l border-[#F6FAFF]">
                  <h4 className="font-heading text-[24px] uppercase text-[#003E60] text-center">{t('technology_page.comparison_spires')}</h4>
                </div>
              </div>
              {comparisonRows.map((row, i) => (
                <div key={row.id} className={cn('flex flex-row items-center gap-5 border-b border-[#EBEFF2]', i % 2 === 0 ? 'bg-[#F6FAFF]' : 'bg-[#EBEFF2]')}>
                  <div className="w-[400px] px-5 py-5">
                    <span className="text-[18px] leading-[120%] text-[#7E7F7F]">{row.criterion}</span>
                  </div>
                  <div className="flex-1 px-5 py-5 border-l border-[#EBEFF2]">
                    <span className="text-[18px] leading-[120%] text-[#7E7F7F] block text-center">{row.traditional_method}</span>
                  </div>
                  <div className="flex-1 px-5 py-5 border-l border-[#EBEFF2] flex items-center justify-center gap-[10px]">
                    <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="9" stroke="#003E60" strokeWidth={1} />
                      <path d="M9 12l2 2 4-4" stroke="#003E60" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-[18px] leading-[120%] text-[#003E60]">{row.spires_method}</span>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-fit">{t('technology_page.comparison_cta')}</Button>
          </div>
        </div>
      )}

      <ContactSection />
    </main>
  );
}
