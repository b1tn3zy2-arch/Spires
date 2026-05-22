import { useTranslation } from 'react-i18next';
import Button from '../../../components/Button';

export default function AdvantagesSection() {
  const { t } = useTranslation();

  const advantages = Array.from({ length: 6 }, (_, i) => ({
    num: i + 1,
    title: t(`home.advantages_item_${i + 1}_title`),
    desc: t(`home.advantages_item_${i + 1}_desc`),
  }));
  return (
    <section className="w-full px-5 xl:px-[130px]">
      <div className="flex flex-row gap-5">
        {/* Left text */}
        <div className="w-[540px] flex flex-col justify-between shrink-0">
          <div className="flex flex-col gap-5">
            <span className="text-[#99A3AA] text-[14px] leading-[120%]">
              [ {t('home.advantages_title')} ]
            </span>
            <h2 className="font-heading text-[40px] leading-[100%] uppercase text-dark">
              {t('home.advantages_heading')}
            </h2>
            <p className="text-[18px] leading-[120%] text-dark">
              {t('home.advantages_desc')}
            </p>
          </div>
          <Button className="w-fit">{t('home.consultation')}</Button>
        </div>

        {/* Right grid */}
        <div className="flex-1 flex flex-row flex-wrap gap-5 content-start">
          {advantages.map((item) => (
            <div
              key={item.num}
              className="bg-[#DCEDFF] rounded-[10px] p-5 w-[540px] min-h-[171px] flex flex-col gap-5"
            >
              <div className="w-[39px] h-[39px] rounded-full bg-[#003E60] flex items-center justify-center shrink-0">
                <span className="font-semibold text-[16px] leading-[19px] text-white">
                  {item.num}
                </span>
              </div>
              <div className="flex flex-col gap-[10px]">
                <h4 className="font-heading text-[24px] leading-[100%] uppercase text-dark">
                  {item.title}
                </h4>
                <p className="text-[16px] leading-[120%] text-dark">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
