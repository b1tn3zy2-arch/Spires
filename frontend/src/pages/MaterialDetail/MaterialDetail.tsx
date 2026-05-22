import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getMaterial } from '../../api/endpoints';
import FadeInView from '../../components/FadeInView';
import ContactSection from '../../components/ContactSection';

export default function MaterialDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const { data: material } = useQuery({
    queryKey: ['material', slug],
    queryFn: () => getMaterial(slug!),
    enabled: !!slug,
    staleTime: 0,
  });

  if (!material) return null;

  const descParagraphs = material.description
    ? material.description.split('\n\n').filter(Boolean)
    : [];
  const applications = material.applications
    ? material.applications.split('\n').filter(Boolean)
    : [];
  const specs = Object.entries(material.specifications || {});

  return (
    <main className="bg-[#FDFEFF]">
      <div className="w-full px-5 xl:px-[130px] pt-[107px]">
        <span className="text-[#99A3AA] text-[14px] leading-[17px]">
          Main - Materials - {material.category_name} - {material.name}
        </span>
      </div>

      <section className="mt-[77px] pb-[60px]">
        <div className="w-full px-5 xl:px-[130px]">
          <FadeInView>
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="w-full rounded-[20px] overflow-hidden bg-[#EBEFF2]">
                {(material.category_image || material.image) ? (
                  <img src={material.category_image || material.image} alt={material.name} className="w-full object-cover aspect-[4/3]" />
                ) : (
                  <div className="w-full aspect-[4/3] bg-[#003E60]/10 flex items-center justify-center">
                    <svg className="w-24 h-24 text-[#003E60]/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7C5 4 4 5 4 7z" />
                    </svg>
                  </div>
                )}
              </div>

              <div>
                <h1 className="font-heading text-[64px] leading-[100%] text-[#333] uppercase mb-8">
                  {material.name}
                </h1>

                {descParagraphs.map((p, i) => (
                  <p key={i} className="text-[#333] text-[18px] leading-[150%] mb-5">{p}</p>
                ))}

                {applications.length > 0 && (
                  <>
                    <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase mb-5">
                      {t('materialDetail.application', 'Application:')}
                    </h4>
                    <ul className="flex flex-col gap-4 mb-10">
                      {applications.map((app, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="w-3 h-3 min-w-[12px] rounded-full border-2 border-[#FD9D00] mt-[5px]" />
                          <span className="text-[#333] text-[18px] leading-[120%]">{app}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {specs.length > 0 && (
                  <>
                    <h4 className="font-heading text-[24px] leading-[100%] text-[#333] uppercase mb-5">
                      {t('materialDetail.specifications', 'Specifications:')}
                    </h4>
                    <div className="bg-[#EBEFF2] rounded-[20px]">
                      {specs.map(([key, value], i) => (
                        <div key={i} className={`flex justify-between items-center px-5 py-[10px] ${i < specs.length - 1 ? 'border-b border-[#E4E7EA]' : ''}`}>
                          <span className="text-[#333] text-[18px] leading-[120%]">{key}</span>
                          <span className="text-[#333] text-[18px] leading-[120%]">{value}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </FadeInView>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
