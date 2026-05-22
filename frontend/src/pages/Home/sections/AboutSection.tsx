import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { getSiteSettings } from '../../../api/endpoints';

export default function AboutSection() {
  const { t } = useTranslation();
  const { data: settings } = useQuery({
    queryKey: ['siteSettings'],
    queryFn: getSiteSettings,
    staleTime: 300000,
  });

  const stats = Array.from({ length: 4 }, (_, i) => ({
    value: t(`home.about_stat_${i + 1}_value`),
    label: t(`home.about_stat_${i + 1}_label`),
  }));
  return (
    <section className="w-full px-5 xl:px-[130px]">
      <div
        className="flex flex-col lg:flex-row items-center p-10 gap-5 rounded-[20px]"
        style={{
          background: 'linear-gradient(254.94deg, #99B9CA -44.31%, #003E60 90.72%)',
        }}
      >
        {/* Image - left */}
        <div className="lg:w-[740px] h-[580px] rounded-[20px] overflow-hidden shrink-0 flex-1">
          <img
            src={settings?.about_image || '/images/about-image.jpg'}
            alt="About SP!RES"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text + stats - right */}
        <div className="max-w-[820px] flex flex-col gap-10">
          <div className="flex flex-col gap-5">
            <span className="text-[#EBEFF2] text-[14px] leading-[120%] font-normal">
              [ {t('home.about_title')} ]
            </span>
            <h2 className="font-heading text-[40px] leading-[100%] uppercase text-white">
              {t('home.about_heading')}
            </h2>
            <p className="text-[18px] leading-[120%] text-white">
              {t('home.about_description')}
            </p>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#DCEDFF] rounded-[10px] p-5 w-[190px] h-[180px] flex flex-col justify-end gap-[10px]"
              >
                <div className="font-heading text-[32px] leading-[100%] uppercase text-dark">
                  {stat.value}
                </div>
                <div className="text-[12px] leading-[120%] text-dark">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
