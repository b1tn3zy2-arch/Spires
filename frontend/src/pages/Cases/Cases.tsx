import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getCases } from '../../api/endpoints';
import type { Case } from '../../types';
import FadeInView from '../../components/FadeInView';
import ContactSection from '../../components/ContactSection';

export default function Cases() {
  const { t } = useTranslation();
  const [allCases, setAllCases] = useState<Case[]>([]);
  const [page, setPage] = useState(1);

  const { data, isFetching } = useQuery({
    queryKey: ['cases', page],
    queryFn: () => getCases(page),
    staleTime: 0,
  });

  useEffect(() => {
    if (data?.results) {
      if (page === 1) {
        setAllCases(data.results);
      } else {
        setAllCases((prev) => [...prev, ...data.results]);
      }
    }
  }, [data, page]);

  const hasMore = data?.next !== null;

  return (
    <main className="bg-[#FDFEFF]">
      <div className="w-full px-5 xl:px-[130px] pt-[107px]">
        <span className="text-[#99A3AA] text-[14px] leading-[17px]">
          {t('breadcrumb.home')} - {t('cases_page.title')}
        </span>
      </div>

      <section className="mt-[77px]">
        <div className="w-full px-5 xl:px-[130px]">
          <FadeInView>
            <h1 className="font-heading text-[64px] leading-[100%] text-[#333] uppercase max-w-[1240px]">
              {t('cases_page.heading')}
            </h1>
          </FadeInView>
        </div>
      </section>

      <section className="mt-[60px] pb-[60px]">
        <div className="w-full px-5 xl:px-[130px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {allCases.map((item, i) => (
              <FadeInView key={item.id} delay={i * 0.1}>
                <Link
                  to={`/cases/${item.slug}`}
                  className="flex flex-row items-center bg-[#EBEFF2] rounded-[20px] overflow-hidden hover:brightness-95 transition-all"
                >
                  <div className="flex flex-col justify-between items-start p-5 gap-[60px] flex-1">
                    <span className="text-[#003E60] text-[16px] leading-[120%]">[ {item.year} ]</span>
                    <div className="flex flex-col gap-5">
                      <h3 className="font-heading text-[32px] leading-[100%] text-[#333] uppercase">
                        {item.title}
                      </h3>
                      <p className="text-[#333] text-[18px] leading-[120%]">
                        {item.description}
                      </p>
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
              </FadeInView>
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center mt-[60px]">
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={isFetching}
                className="inline-flex items-center justify-center px-[60px] py-5 border border-[#99A3AA] text-[#99A3AA] text-[16px] leading-[120%] rounded-[10px] cursor-pointer hover:bg-[#99A3AA] hover:text-white transition-all disabled:opacity-50"
              >
                {t('cases_page.show_more')}
              </button>
            </div>
          )}
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
