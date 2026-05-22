import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getCase } from '../../api/endpoints';
import type { Case, Review } from '../../types';
import FadeInView from '../../components/FadeInView';
import ContactSection from '../../components/ContactSection';

interface Stage {
  title: string;
  description: string;
  order: number;
}

interface ResultComparison {
  criterion: string;
  traditional_value: string;
  spires_value: string;
  order: number;
}

interface GalleryImage {
  image: string;
  title: string;
}

interface CaseDetail extends Case {
  key_parameters: Record<string, string> | null;
  problems: string[] | null;
  objectives: string[] | null;
  stages: Stage[] | null;
  result_comparisons: ResultComparison[] | null;
  related_cases: Case[] | null;
  reviews: Review[] | null;
  gallery: GalleryImage[] | null;
}

export default function CaseDetail() {
  const { t } = useTranslation();
  const { slug } = useParams<{ slug: string }>();

  const { data: caseItem } = useQuery({
    queryKey: ['case', slug],
    queryFn: () => getCase(slug!),
    enabled: !!slug,
    staleTime: 0,
  });

  const c = caseItem as CaseDetail | undefined;

  if (!c) return null;

  const keyParams: [string, string][] = c.key_parameters
    ? Object.entries(c.key_parameters)
    : [];
  const problems: string[] = c.problems || [];
  const objectives: string[] = c.objectives || [];
  const stages: Stage[] = c.stages || [];
  const comparisons: ResultComparison[] = c.result_comparisons || [];
  const relatedCases: Case[] = c.related_cases || [];
  const reviews: Review[] = c.reviews || [];
  const gallery: GalleryImage[] = c.gallery || [];
  const descParagraphs = c.full_description
    ? c.full_description.split('\n').filter(Boolean)
    : [c.description];

  return (
    <main className="bg-[#FDFEFF]">
      <div className="w-full px-5 xl:px-[130px] pt-[107px]">
        <span className="text-[#99A3AA] text-[14px] leading-[17px]">
          {t('breadcrumb.home')} - {t('cases_page.title')} - {c.title}
        </span>
      </div>

      <section className="mt-[77px]">
        <div className="w-full px-5 xl:px-[130px]">
          <FadeInView>
            <div className="grid lg:grid-cols-[960px_1fr] gap-5 items-start">
              <div className="flex flex-col gap-5">
                <h1 className="font-heading text-[64px] leading-[100%] text-[#333] uppercase">
                  {c.title}
                </h1>
                <div className="flex flex-col gap-5">
                  {descParagraphs.map((p, i) => (
                    <p key={i} className="text-[#333] text-[18px] leading-[120%]">{p}</p>
                  ))}

                  {keyParams.length > 0 && (
                    <div className="flex flex-col gap-5">
                      <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">
                        {t('case_detail.key_parameters')}
                      </h4>
                      <div className="bg-[#EBEFF2] rounded-[20px] overflow-hidden">
                        {keyParams.map(([key, value], i) => (
                          <div
                            key={i}
                            className="flex items-center border-b border-[#E4E7EA] last:border-b-0"
                          >
                            <span className="text-[#333] text-[18px] leading-[120%] py-[10px] px-5 w-[337px] min-w-[337px]">
                              {key}
                            </span>
                            <span className="text-[#333] text-[18px] leading-[120%] py-[10px] px-5 border-l border-[#E4E7EA] flex-1">
                              {value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {c.image && (
                <div
                  className="w-full h-[720px] rounded-[20px] overflow-hidden bg-cover bg-center"
                  style={{ backgroundImage: `url('${c.image}')` }}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-[51px] h-[51px] rounded-full bg-white/80 flex items-center justify-center">
                      <svg className="w-6 h-6 text-[#333] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </FadeInView>
        </div>
      </section>

      {(problems.length > 0 || objectives.length > 0) && (
        <section className="mt-[94px]">
          <div className="w-full px-5 xl:px-[130px]">
            <FadeInView>
              <div className="flex flex-col gap-5">
                <span className="text-[#99A3AA] text-[14px] leading-[120%]">{t('case_detail.objectives_goals')}</span>
                <h2 className="font-heading text-[40px] leading-[100%] text-[#333] uppercase">
                  {t('case_detail.customer_encounter')}
                </h2>
                {c.challenge && (
                  <p className="text-[#333] text-[18px] leading-[120%] max-w-[1100px]">{c.challenge}</p>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
                {problems.length > 0 && (
                  <div className="bg-[#EBEFF2] rounded-[20px] p-10 flex flex-col gap-10">
                    <div className="flex flex-col gap-5">
                      <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">
                        {t('case_detail.main_problems')}
                      </h4>
                      <ul className="flex flex-col gap-5">
                        {problems.map((item, i) => (
                          <li key={i} className="flex items-start gap-[10px]">
                            <span className="w-[12px] h-[12px] min-w-[12px] rounded-full border-2 border-[#FD9D00] mt-[5px]" />
                            <span className="text-[#333] text-[18px] leading-[120%]">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {objectives.length > 0 && (
                  <div className="bg-[#EBEFF2] rounded-[20px] p-10 flex flex-col gap-10">
                    <div className="flex flex-col gap-5">
                      <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">
                        {t('case_detail.project_objectives')}
                      </h4>
                      <ul className="flex flex-col gap-5">
                        {objectives.map((item, i) => (
                          <li key={i} className="flex items-start gap-[10px]">
                            <span className="w-[12px] h-[12px] min-w-[12px] rounded-full border-2 border-[#FD9D00] mt-[5px]" />
                            <span className="text-[#333] text-[18px] leading-[120%]">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </FadeInView>
          </div>
        </section>
      )}

      {gallery.length > 0 && (
        <section className="mt-[94px]">
          <div className="w-full flex justify-center">
            <FadeInView>
              <div className="flex flex-row gap-5">
                {gallery.map((img, i) => (
                  <div
                    key={i}
                    className="w-[820px] h-[500px] rounded-[20px] overflow-hidden bg-cover bg-center"
                    style={{ backgroundImage: `url('${img.image}')` }}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-[51px] h-[51px] rounded-full bg-white/80 flex items-center justify-center">
                        <svg className="w-6 h-6 text-[#333] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeInView>
          </div>
        </section>
      )}

      {stages.length > 0 && (
        <section className="mt-[94px]">
          <div className="w-full px-5 xl:px-[130px]">
            <FadeInView>
              <div className="flex flex-row gap-5">
                <div className="bg-[#EBEFF2] rounded-[20px] p-10 flex flex-col gap-10 w-[540px] min-w-[540px]">
                  <div className="flex flex-col gap-5">
                    <span className="text-[#99A3AA] text-[14px] leading-[120%]">{t('case_detail.description')}</span>
                    <h2 className="font-heading text-[40px] leading-[100%] text-[#333] uppercase">
                      {t('case_detail.how_work_went')}
                    </h2>
                    {c.solution && (
                      <p className="text-[#333] text-[20px] leading-[120%]">{c.solution}</p>
                    )}
                  </div>
                </div>

                <div className="bg-[#EBEFF2] rounded-[20px] p-10 flex-1 flex flex-row justify-between items-center gap-5">
                  <div className="flex flex-col gap-[60px] flex-1">
                    {stages.length > 0 && (
                      <div className="flex flex-col gap-5">
                        <h3 className="font-heading text-[32px] leading-[100%] text-[#333] uppercase">
                          {stages[0].title}
                        </h3>
                        <p className="text-[#333] text-[18px] leading-[120%]">{stages[0].description}</p>
                      </div>
                    )}
                    {stages.length > 1 && (
                      <div className="flex flex-row items-center gap-[5px]">
                        <div className="w-[24px] h-[24px] bg-[#EBEFF2] rounded-[5px] flex items-center justify-center cursor-pointer">
                          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none">
                            <path d="M15 18l-6-6 6-6" stroke="#B2BABF" strokeWidth="1" />
                          </svg>
                        </div>
                        <div className="w-[24px] h-[24px] bg-[#99B9CA] rounded-[5px] flex items-center justify-center cursor-pointer">
                          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" transform="scale(-1,1)">
                            <path d="M15 18l-6-6 6-6" stroke="white" strokeWidth="1" />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-[9px]">
                    {stages.map((_, i) => (
                      <span
                        key={i}
                        className={`w-[12px] h-[12px] rounded-full ${i === 0 ? 'border-2 border-[#FD9D00]' : 'bg-[#EBEFF2]'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </FadeInView>
          </div>
        </section>
      )}

      {comparisons.length > 0 && (
        <section className="mt-[94px]">
          <div className="w-full px-5 xl:px-[130px]">
            <FadeInView>
              <div className="bg-gradient-to-br from-[#99B9CA] to-[#003E60] rounded-[20px] p-10 flex flex-col items-center gap-10">
                <div className="flex flex-col items-center gap-5">
                  <span className="text-[#E4E7EA] text-[14px] leading-[120%]">{t('cases_page.results')}</span>
                  <h2 className="font-heading text-[40px] leading-[100%] text-white uppercase">
                    {t('case_detail.achieved')}
                  </h2>
                </div>

                <div className="bg-[#FFFEFD] rounded-[20px] overflow-hidden w-full max-w-[1580px]">
                  <div className="flex flex-row border-b border-[#DCEDFF] bg-[#FDFEFF]">
                    <div className="w-[500px] min-w-[500px] px-5 py-5">
                      <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">{t('case_detail.criteria')}</h4>
                    </div>
                    <div className="flex-1 px-5 py-5 border-l border-[#DCEDFF] flex justify-center">
                      <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">{t('case_detail.traditional_method')}</h4>
                    </div>
                    <div className="flex-1 px-5 py-5 border-l border-[#DCEDFF] bg-[#DCEDFF] flex justify-center">
                      <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">{t('case_detail.spires_method')}</h4>
                    </div>
                  </div>

                  {comparisons.map((row, i) => (
                    <div key={i} className="flex flex-row border-b border-[#EBEFF2] last:border-b-0" style={{ background: '#EBEFF2' }}>
                      <div className="w-[500px] min-w-[500px] px-5 py-[20px]">
                        <span className="text-[#333] text-[18px] leading-[120%]">{row.criterion}</span>
                      </div>
                      <div className="flex-1 px-5 py-[20px] border-l border-[#EBEFF2] flex justify-center items-center">
                        <span className="text-[#333] text-[18px] leading-[120%]">{row.traditional_value}</span>
                      </div>
                      <div className="flex-1 px-5 py-[20px] border-l border-[#EBEFF2] bg-[#DCEDFF] flex justify-center items-center">
                        <span className="text-[#333] text-[18px] leading-[120%]">{row.spires_value}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  to="/contacts"
                  className="inline-flex items-center justify-center px-[60px] py-5 bg-[#FD9D00] text-white text-[16px] leading-[120%] rounded-[10px] w-fit hover:brightness-110 transition-all"
                >
                  {t('home.consultation')}
                </Link>
              </div>
            </FadeInView>
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section className="mt-[94px]">
          <div className="w-full px-5 xl:px-[130px]">
            <FadeInView>
              <div className="flex flex-row justify-between items-end">
                <div className="flex flex-col gap-5">
                  <span className="text-[#99A3AA] text-[14px] leading-[120%]">{t('home.reviews_title')}</span>
                  <h2 className="font-heading text-[40px] leading-[100%] text-[#333] uppercase">
                    {t('home.reviews_heading')}
                  </h2>
                </div>
                <div className="flex flex-row gap-[10px]">
                  <div className="w-[34px] h-[34px] bg-[#EBEFF2] rounded-[5px] flex items-center justify-center cursor-pointer">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <path d="M15 18l-6-6 6-6" stroke="#B2BABF" strokeWidth="1.5" />
                    </svg>
                  </div>
                  <div className="w-[34px] h-[34px] bg-[#DCEDFF] rounded-[5px] flex items-center justify-center cursor-pointer">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" transform="scale(-1,1)">
                      <path d="M15 18l-6-6 6-6" stroke="#333" strokeWidth="1.5" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
                {reviews.map((review) => (
                  <div key={review.id} className="flex flex-col gap-[5px]">
                    <div
                      className="w-full h-[106px] rounded-[20px] bg-cover bg-center border border-[#EBEFF2]"
                      style={{ backgroundImage: review.image ? `url('${review.image}')` : "url('/image.png')" }}
                    />
                    <div className="bg-[#EBEFF2] rounded-[20px] p-5 flex flex-col gap-5">
                      <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">
                        {review.author_company || review.author_name}
                      </h4>
                      <p className="text-[#333] text-[18px] leading-[120%]">{review.text}</p>
                      <span className="text-[#003E60] text-[16px] leading-[120%]">[ {review.date} ]</span>
                    </div>
                  </div>
                ))}
              </div>
            </FadeInView>
          </div>
        </section>
      )}

      {relatedCases.length > 0 && (
        <section className="mt-[94px]">
          <div className="w-full px-5 xl:px-[130px]">
            <FadeInView>
              <div className="flex flex-row justify-between items-end">
                <div className="flex flex-col gap-5">
                  <span className="text-[#99A3AA] text-[14px] leading-[120%]">{t('case_detail.similar_projects')}</span>
                  <h2 className="font-heading text-[40px] leading-[100%] text-[#333] uppercase">
                    {t('case_detail.maybe_interested')}
                  </h2>
                </div>
                <div className="flex flex-row gap-[10px]">
                  <div className="w-[34px] h-[34px] bg-[#EBEFF2] rounded-[5px] flex items-center justify-center cursor-pointer">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <path d="M15 18l-6-6 6-6" stroke="#B2BABF" strokeWidth="1.5" />
                    </svg>
                  </div>
                  <div className="w-[34px] h-[34px] bg-[#DCEDFF] rounded-[5px] flex items-center justify-center cursor-pointer">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" transform="scale(-1,1)">
                      <path d="M15 18l-6-6 6-6" stroke="#333" strokeWidth="1.5" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
                {relatedCases.map((item) => (
                  <Link
                    key={item.id}
                    to={`/cases/${item.slug}`}
                    className="flex flex-row items-center bg-[#EBEFF2] rounded-[20px] overflow-hidden hover:brightness-95 transition-all"
                  >
                    <div className="flex flex-col justify-between items-start p-5 gap-[60px] flex-1">
                      <span className="text-[#003E60] text-[16px] leading-[120%]">[ {item.year} ]</span>
                      <div className="flex flex-col gap-5">
                        <h3 className="font-heading text-[32px] leading-[100%] text-[#333] uppercase">
                          {item.title}
                        </h3>
                        <p className="text-[#333] text-[18px] leading-[120%]">{item.description}</p>
                      </div>
                      <span className="inline-flex items-center justify-center px-[60px] py-[10px] border border-[#99A3AA] text-[#99A3AA] text-[16px] leading-[120%] rounded-[10px]">
                        {t('home.cases_detail')}
                      </span>
                    </div>
                    <div
                      className="w-[380px] h-[441px] min-w-[380px] bg-cover bg-center"
                      style={{ backgroundImage: item.image ? `url('${item.image}')` : undefined }}
                    />
                  </Link>
                ))}
              </div>
            </FadeInView>
          </div>
        </section>
      )}

      <div className="mt-[94px]">
        <ContactSection />
      </div>
    </main>
  );
}
