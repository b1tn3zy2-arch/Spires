import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getSolution } from '../../api/endpoints';
import FadeInView from '../../components/FadeInView';
import ContactSection from '../../components/ContactSection';
import { useTranslation } from 'react-i18next';

export default function SolutionDetail() {
  const { t } = useTranslation();
  const { slug } = useParams<{ slug: string }>();

  const { data: solution } = useQuery({
    queryKey: ['solution', slug],
    queryFn: () => getSolution(slug!),
    enabled: !!slug,
    staleTime: 0,
  });

  if (!solution) return null;

  const advantages = solution.advantages || [];
  const economyItems = advantages.slice(0, 4);
  const advantageCards = advantages.slice(4, 9);
  const suitableItems = advantages.slice(9, 13);
  const descParagraphs = solution.full_description
    ? solution.full_description.split('\n').filter(Boolean)
    : [solution.description];

  return (
    <main className="flex flex-col gap-5 w-full pb-10 bg-[#FDFEFF]">
      {/* Breadcrumb */}
      <div className="w-full px-5 xl:px-[130px] pt-[107px]">
        <span className="text-[#99A3AA] text-[14px] leading-[17px]">
          [ Main - Solutions - {solution.title} ]
        </span>
      </div>

      {/* Title + description */}
      <div className="w-full px-5 xl:px-[130px]">
        <div className="max-w-[1240px]">
          <h1 className="font-heading text-[64px] leading-[100%] uppercase text-dark">
            {solution.title}
          </h1>
        </div>
      </div>
      <div className="w-full px-5 xl:px-[130px]">
        <div className="flex flex-col gap-[10px] max-w-[1100px]">
          {descParagraphs.map((p, i) => (
            <p key={i} className="text-[18px] leading-[120%] text-dark">{p}</p>
          ))}
        </div>
      </div>

      {/* Economy section */}
      <div className="w-full px-5 xl:px-[130px]">
        <div className="flex flex-row items-center p-10 gap-5 rounded-[20px]"
          style={{ background: 'linear-gradient(254.94deg, #99B9CA -44.31%, #003E60 90.72%)' }}>
          {/* Image left */}
          {solution.economy_image && (
            <div className="w-[740px] h-[457px] rounded-[20px] overflow-hidden shrink-0">
              <img src={solution.economy_image} alt={solution.title} className="w-full h-full object-cover" />
            </div>
          )}
          {/* Content right */}
          <div className="flex-1 flex flex-col gap-10">
            <div className="flex flex-col gap-5">
              <span className="text-[#EBEFF2] text-[14px] leading-[120%]">[ Economy ]</span>
              <h2 className="font-heading text-[40px] leading-[100%] uppercase text-white">
                {solution.economy_title || t('solution_detail.label_economy')}
              </h2>
              <p className="text-[18px] leading-[120%] text-white">
                {solution.economy_description || ''}
              </p>
            </div>
            {economyItems.length > 0 && (
              <div className="flex flex-row flex-wrap gap-5">
                {economyItems.map((item) => (
                  <div key={item.id} className="bg-[#DCEDFF] rounded-[10px] p-5 flex flex-col justify-end gap-[10px] w-[400px] h-[128px]">
                    <h3 className="font-heading text-[32px] leading-[100%] uppercase text-dark">{item.title}</h3>
                    <p className="text-[12px] leading-[120%] text-dark">{item.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Advantages section */}
      {advantageCards.length > 0 && (
        <div className="w-full px-5 xl:px-[130px]">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-5">
              <span className="text-[#99A3AA] text-[14px] leading-[120%]">[ Advantages ]</span>
              <h2 className="font-heading text-[40px] leading-[100%] uppercase text-dark">
                {solution.advantages_title || t('solution_detail.label_advantages')}
              </h2>
            </div>
            <div className="flex flex-row flex-wrap gap-5">
              {advantageCards.map((item) => (
                <div key={item.id} className="bg-[#DCEDFF] rounded-[10px] p-5 flex flex-col gap-5 w-[260px] h-[160px]">
                  <h4 className="font-heading text-[24px] leading-[100%] uppercase text-dark">{item.title}</h4>
                  <p className="text-[16px] leading-[120%] text-dark">{item.description}</p>
                </div>
              ))}
              {solution.advantages_image && (
                <div className="w-[260px] h-[160px] rounded-[10px] overflow-hidden shrink-0">
                  <img src={solution.advantages_image} alt="Advantages" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Suitable for whom + Gallery */}
      {suitableItems.length > 0 && (
        <div className="w-full px-5 xl:px-[130px]">
          <div className="flex flex-row gap-5">
            {/* Gallery image */}
            <div className="w-[680px] h-[363px] shrink-0">
              {solution.gallery_image ? (
                <img src={solution.gallery_image} alt={solution.title} className="w-full h-full object-cover rounded-[20px]" />
              ) : (
                <div className="w-full h-full rounded-[20px] bg-[#EBEFF2]" />
              )}
            </div>
            {/* Suitable items */}
            <div className="flex-1 flex flex-col gap-5">
              <div className="flex flex-col gap-5">
                <span className="text-[#99A3AA] text-[14px] leading-[120%]">{t('solution_detail.label_suitable_for_whom')}</span>
                <h2 className="font-heading text-[40px] leading-[100%] uppercase text-dark">
                  {solution.suitable_title || t('solution_detail.label_suitable_for_whom')}
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-5">
                {suitableItems.map((item) => (
                  <div key={item.id} className="bg-[#DCEDFF] rounded-[10px] p-5 flex flex-col gap-5 w-[470px] h-[123px]">
                    <div className="w-[39px] h-[39px] rounded-full bg-[#003E60] flex items-center justify-center">
                      <span className="font-semibold text-[16px] text-white">{item.order}</span>
                    </div>
                    <h4 className="font-heading text-[24px] leading-[100%] uppercase text-dark">{item.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <ContactSection />
    </main>
  );
}
