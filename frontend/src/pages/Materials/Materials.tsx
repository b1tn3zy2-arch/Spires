import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getMaterialCategories } from '../../api/endpoints';
import FadeInView from '../../components/FadeInView';
import ContactSection from '../../components/ContactSection';

export default function Materials() {
  const { t } = useTranslation();
  const { data: categories } = useQuery({
    queryKey: ['materialCategories'],
    queryFn: getMaterialCategories,
    staleTime: 0,
  });

  const items = categories ?? [];

  return (
    <main className="bg-[#FDFEFF]">
      <div className="w-full px-5 xl:px-[130px] pt-[107px]">
        <span className="text-[#99A3AA] text-[14px] leading-[17px]">{t('materials.breadcrumb', 'Main - Materials')}</span>
      </div>

      <section className="mt-[77px]">
        <div className="w-full px-5 xl:px-[130px]">
          <FadeInView>
            <h1 className="font-heading text-[64px] leading-[100%] text-[#333] uppercase max-w-[1240px]">
              {t('materials.heading', 'Supplies for professional sanitation')}
            </h1>
          </FadeInView>
        </div>
      </section>

      <section className="mt-[60px] pb-[168px]">
        <div className="w-full px-5 xl:px-[130px]">
          <div className="flex flex-row flex-wrap gap-5">
            {items.map((cat, i) => (
              <FadeInView key={cat.id || i} delay={i * 0.1}>
                <Link
                  to={`/materials/category/${cat.slug}`}
                  className="block w-[540px] h-[336px] bg-[#EBEFF2] rounded-[20px] p-5 flex flex-col gap-5 hover:shadow-md transition-shadow"
                >
                  <div className="w-[500px] h-[158px] rounded-[10px] overflow-hidden shrink-0">
                    {cat.image ? (
                      <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-[#003E60]/10 flex items-center justify-center">
                        <svg className="w-12 h-12 text-[#003E60]/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7C5 4 4 5 4 7z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <h3 className="font-heading text-[32px] leading-[100%] uppercase text-dark">
                    {cat.name}
                  </h3>
                  <p className="text-[18px] leading-[120%] text-dark line-clamp-3">
                    {cat.description}
                  </p>
                </Link>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
