import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { getSiteSettings } from '../../../api/endpoints';
import Button from '../../../components/Button';

export default function TechnologySection() {
  const { t } = useTranslation();
  const { data: settings } = useQuery({
    queryKey: ['siteSettings'],
    queryFn: getSiteSettings,
    staleTime: 0,
  });
  return (
    <section className="w-full px-5 xl:px-[130px]">
      <div className="flex flex-row gap-5 items-stretch">
        {/* Left column - text */}
        <div className="bg-[#EBEFF2] rounded-[20px] p-[40px_60px] flex flex-col gap-10 w-[960px]">
          <div className="flex flex-col gap-5">
            <span className="text-[#99A3AA] text-[14px] leading-[17px]">
              [ {t('home.technology_title')} ]
            </span>
            <div className="flex flex-col gap-[10px]">
              <h2 className="font-heading text-[40px] leading-[100%] uppercase text-dark">
                {t('home.technology_heading')}
              </h2>
              <p className="text-[20px] leading-[120%] text-dark">
                {t('home.technology_description')}
              </p>
            </div>
            <div className="flex flex-col gap-5">
              {Array.from({ length: 4 }, (_, i) => t(`home.technology_item_${i + 1}`)).map((item, i) => (
                <div key={i} className="flex flex-row items-center gap-[10px]">
                  <span className="w-3 h-3 rounded-full border-2 border-[#FD9D00] bg-[#FDFEFF] shrink-0" />
                  <span className="text-[18px] leading-[120%] text-dark">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-row gap-5">
            <Button>{t('home.cta')}</Button>
            <Button variant="outline">{t('home.technology_more')}</Button>
          </div>
        </div>

        {/* Right column - image */}
        <div className="w-[680px] rounded-[20px] overflow-hidden flex items-center justify-center">
          <img
            src={settings?.tech_block_image || '/images/technology-image.jpg'}
            alt="Technology"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
