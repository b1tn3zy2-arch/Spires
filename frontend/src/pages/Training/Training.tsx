import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../../api/client';
import { getTrainingList, getTrainingKeyOutcomes } from '../../api/endpoints';
import FadeInView from '../../components/FadeInView';
import ContactSection from '../../components/ContactSection';

export default function Training() {
  const { t } = useTranslation();

  const { data: trainingList } = useQuery({
    queryKey: ['training'],
    queryFn: getTrainingList,
    staleTime: 0,
  });

  const { data: keyOutcomes } = useQuery({
    queryKey: ['trainingKeyOutcomes'],
    queryFn: getTrainingKeyOutcomes,
    staleTime: 0,
  });

  const { data: formats } = useQuery({
    queryKey: ['trainingFormats'],
    queryFn: () => apiClient.get('/training-formats/').then(r => r.data),
    staleTime: 0,
  });

  const { data: reasons } = useQuery({
    queryKey: ['trainingBenefits'],
    queryFn: () => apiClient.get('/training-benefits/').then(r => r.data),
    staleTime: 0,
  });

  const { data: supports } = useQuery({
    queryKey: ['trainingSupport'],
    queryFn: () => apiClient.get('/training-support/').then(r => r.data),
    staleTime: 0,
  });

  const sortedOutcomes = keyOutcomes
    ? [...keyOutcomes].sort((a, b) => a.order - b.order)
    : [];

  const heroImage = trainingList?.[0]?.image;

  return (
    <main className="bg-[#FDFEFF]">
      {/* Breadcrumb */}
      <div className="w-full px-5 xl:px-[130px] pt-[107px]">
        <span className="text-[#99A3AA] text-[14px] leading-[17px]">{t('training.breadcrumb', 'Main - Training')}</span>
      </div>

      {/* Hero */}
      <section className="mt-[77px]">
        <div className="w-full px-5 xl:px-[130px]">
          <FadeInView>
            <div className="grid lg:grid-cols-2 gap-5 items-start">
              {/* Left - Content */}
              <div className="flex flex-col gap-5">
                <h1 className="font-heading text-[64px] leading-[100%] text-[#333] uppercase max-w-[540px]">
                  {t('training.hero.heading', 'Learning how to work with the system')}
                </h1>

                <div className="flex flex-col gap-[10px]">
                  <p className="text-[#333] text-[18px] leading-[120%]">
                    {t('training.hero.paragraph1', 'SP!RES technology is effective only in the right hands. We offer a full-fledged training course for your specialists, which guarantees the correct application of the system and maximum results at the facilities.')}
                  </p>
                  <p className="text-[#333] text-[18px] leading-[120%]">
                    {t('training.hero.paragraph2', 'The training is designed to turn your team into experts in trenchless rehabilitation in the shortest possible time. You get not just instructions, but constant support and access to relevant materials.')}
                  </p>
                </div>

                {sortedOutcomes.length > 0 && (
                  <div className="flex flex-col gap-5">
                    <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">
                      {t('training.hero.outcomesLabel', 'Key learning outcomes:')}
                    </h4>
                    <ul className="flex flex-col gap-5">
                      {sortedOutcomes.map((item) => (
                        <li key={item.id} className="flex items-center gap-[10px]">
                          <span className="w-[12px] h-[12px] min-w-[12px] rounded-full border-2 border-[#FD9D00]" />
                          <span className="text-[#333] text-[18px] leading-[120%]">{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <Link
                  to="/contacts"
                  className="inline-flex items-center justify-center px-[60px] py-5 bg-[#FD9D00] text-white text-[16px] leading-[120%] rounded-[10px] w-fit hover:brightness-110 transition-all"
                >
                  {t('training.hero.button', 'Get a training consultation')}
                </Link>
              </div>

              {/* Right - Image */}
              <div
                className="w-full h-[581px] rounded-[20px] overflow-hidden bg-cover bg-center"
                style={{ backgroundImage: heroImage ? `url(${heroImage})` : "url('/Rectangle 5.png')" }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-[51px] h-[51px] rounded-full bg-white/80 flex items-center justify-center">
                    <svg className="w-6 h-6 text-[#333] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </FadeInView>
        </div>
      </section>

      {/* Learning formats */}
      {formats && formats.length > 0 && (
        <section className="mt-[94px]">
          <div className="w-full px-5 xl:px-[130px]">
            <FadeInView>
              <div className="bg-gradient-to-br from-[#99B9CA] to-[#003E60] rounded-[20px] px-10 py-10">
                <div className="flex flex-col items-center gap-10">
                  <div className="flex flex-col items-center gap-5 self-stretch">
                    <span className="text-[#EBEFF2] text-[14px] leading-[120%]">{t('training.formats.sectionLabel', 'How is the training going')}</span>
                    <h2 className="font-heading text-[40px] leading-[100%] text-white uppercase text-center">
                      {t('training.formats.heading', 'Learning formats: from theory to on-site practice')}
                    </h2>
                    <p className="text-white text-[18px] leading-[120%] text-center max-w-[1580px]">
                      {t('training.formats.description', 'We understand that each company has its own schedule and training level. Therefore, we offer several formats that can be combined.')}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
                    {formats.map((f, i) => (
                      <div key={i} className="bg-[#DCEDFF] rounded-[10px] p-5 flex flex-col justify-between gap-10">
                        <div className="flex flex-col gap-10">
                          <div className="flex flex-col gap-10">
                            <div className="w-[39px] h-[39px] rounded-full bg-[#003E60] flex items-center justify-center">
                              <span className="text-[#FFFEFD] text-[16px] font-semibold leading-[19px]">{f.num}</span>
                            </div>
                            <h3 className="font-heading text-[32px] leading-[100%] text-[#333] uppercase">
                              {f.title}
                            </h3>
                          </div>
                          <div className="flex flex-col gap-5">
                            <p className="text-[#333] text-[16px] leading-[120%]">
                              {f.desc}
                            </p>
                            <div className="flex flex-col gap-[10px]">
                              <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">
                                {t('training.formats.forWhom', 'For whom:')}
                              </h4>
                              <p className="text-[#333] text-[16px] leading-[120%]">
                                {f.audience}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeInView>
          </div>
        </section>
      )}

      {/* Why learning is an investment */}
      {reasons && reasons.length > 0 && (
        <section className="mt-[94px]">
          <div className="w-full px-5 xl:px-[130px]">
            <FadeInView>
              <div className="flex flex-col gap-5">
                <span className="text-[#99A3AA] text-[14px] leading-[120%]">{t('training.investment.sectionLabel', 'What is it necessary for')}</span>
                <h2 className="font-heading text-[40px] leading-[100%] text-[#333] uppercase">
                  {t('training.investment.heading', 'Why learning is an investment, not an expense')}
                </h2>
                <p className="text-[#333] text-[18px] leading-[120%] max-w-[1100px]">
                  {t('training.investment.description', 'Many people think, "We\'ve bought the equipment, we\'ll figure it out for ourselves." But practice shows that a lack of skills leads to mistakes, damage to materials, and missed deadlines.')}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mt-5">
                {reasons.map((b, i) => (
                  <div key={i} className="bg-[#DCEDFF] rounded-[10px] p-5 flex flex-col justify-end gap-5">
                    <div className="flex flex-col gap-[10px]">
                      <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">
                        {b.title}
                      </h4>
                      <p className="text-[#333] text-[16px] leading-[120%]">
                        {b.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeInView>
          </div>
        </section>
      )}

      {/* Support */}
      {supports && supports.length > 0 && (
        <section className="mt-[94px]">
          <div className="w-full px-5 xl:px-[130px]">
            <FadeInView>
              <div className="grid lg:grid-cols-[540px_1fr] gap-5">
                {/* Left */}
                <div className="flex flex-col gap-10">
                  <div className="flex flex-col gap-5">
                    <span className="text-[#99A3AA] text-[14px] leading-[120%]">{t('training.support.sectionLabel', 'Support')}</span>
                    <h2 className="font-heading text-[40px] leading-[100%] text-[#333] uppercase">
                      {t('training.support.heading', "We don't abandon graduates.")}
                    </h2>
                    <p className="text-[#333] text-[18px] leading-[120%]">
                      {t('training.support.description', 'The training does not end with obtaining a certificate. We accompany our clients at all stages of the SP!RES operation.')}
                    </p>
                  </div>
                  <Link
                    to="/contacts"
                    className="inline-flex items-center justify-center px-[60px] py-5 bg-[#FD9D00] text-white text-[16px] leading-[120%] rounded-[10px] w-fit hover:brightness-110 transition-all"
                  >
                    {t('training.support.button', 'Get a consultation')}
                  </Link>
                </div>

                {/* Right - Support cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {supports.map((s, i) => (
                    <div key={i} className="bg-[#EBEFF2] rounded-[10px] p-5 flex flex-col gap-5">
                      <div className="w-[39px] h-[39px] rounded-full bg-[#003E60] flex items-center justify-center">
                        <span className="text-[#FFFEFD] text-[16px] font-semibold leading-[19px]">{s.num}</span>
                      </div>
                      <div className="flex flex-col gap-[10px]">
                        <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase">
                          {s.title}
                        </h4>
                        <p className="text-[#333] text-[16px] leading-[120%]">
                          {s.sub}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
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
