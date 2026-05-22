import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getMaterials } from '../../api/endpoints';
import FadeInView from '../../components/FadeInView';
import ContactSection from '../../components/ContactSection';

export default function CategoryMaterials() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const { data } = useQuery({
    queryKey: ['materials', slug],
    queryFn: () => getMaterials(slug),
    enabled: !!slug,
    staleTime: 0,
  });

  const items = data?.results ?? [];

  return (
    <main className="bg-[#FDFEFF]">
      <div className="w-full px-5 xl:px-[130px] pt-[107px]">
        <span className="text-[#99A3AA] text-[14px] leading-[17px]">
          Main - Materials - {items[0]?.category_name || ''}
        </span>
      </div>

      <section className="mt-[77px]">
        <div className="w-full px-5 xl:px-[130px]">
          <FadeInView>
            <h1 className="font-heading text-[64px] leading-[100%] text-[#333] uppercase max-w-[1240px]">
              {items[0]?.category_name || ''}
            </h1>
          </FadeInView>
        </div>
      </section>

      <section className="mt-[60px] pb-[168px]">
        <div className="w-full px-5 xl:px-[130px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((item, i) => (
              <FadeInView key={item.id} delay={i * 0.08}>
                <Link
                  to={`/materials/${item.slug}`}
                  className="block bg-[#EBEFF2] rounded-[20px] p-5 flex flex-col gap-5 w-[400px] min-h-[475px] hover:shadow-md transition-shadow"
                >
                  <div className="w-[360px] h-[180px] rounded-[10px] overflow-hidden shrink-0">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-[#003E60]/10 flex items-center justify-center">
                        <svg className="w-12 h-12 text-[#003E60]/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7C5 4 4 5 4 7z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <h4 className="font-heading text-[24px] leading-[100%] uppercase text-dark">
                    {item.name}
                  </h4>
                  <p className="text-[18px] leading-[120%] text-dark line-clamp-3 flex-1">
                    {item.description}
                  </p>
                  <span className="inline-flex items-center justify-center px-[60px] py-5 border border-[#99A3AA] text-[#99A3AA] rounded-[10px] text-[16px] leading-[120%] hover:bg-[#99A3AA] hover:text-white transition-all">
                    {t('category_materials.more_detailed', 'More detailed')}
                  </span>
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
