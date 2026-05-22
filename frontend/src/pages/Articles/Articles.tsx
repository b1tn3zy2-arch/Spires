import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getArticles } from '../../api/endpoints';
import FadeInView from '../../components/FadeInView';
import ContactSection from '../../components/ContactSection';

export default function Articles() {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [allItems, setAllItems] = useState<any[]>([]);

  const { data, isLoading } = useQuery({
    queryKey: ['articles', page],
    queryFn: () => getArticles(page),
    staleTime: 0,
  });

  const items = data?.results ?? [];
  const merged = page === 1 ? items : [...allItems, ...items];
  const hasMore = data?.next != null;

  const loadMore = () => {
    if (!isLoading && hasMore) {
      setAllItems(merged);
      setPage(p => p + 1);
    }
  };

  return (
    <main className="bg-[#FDFEFF]">
      <div className="w-full px-5 xl:px-[130px] pt-[107px]">
        <span className="text-[#99A3AA] text-[14px] leading-[17px]">{t('articles_page.breadcrumb', 'Main - Articles')}</span>
      </div>

      <section className="mt-[77px]">
        <div className="w-full px-5 xl:px-[130px]">
          <FadeInView>
            <h1 className="font-heading text-[64px] leading-[100%] text-[#333] uppercase max-w-[1240px]">
              {t('articles_page.heading', 'SP!RES blog and technical articles')}
            </h1>
          </FadeInView>
        </div>
      </section>

      <section className="mt-[60px] pb-[60px]">
        <div className="w-full px-5 xl:px-[130px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {merged.map((article, i) => (
              <FadeInView key={article.id} delay={i * 0.08}>
                <Link to={`/articles/${article.slug}`} className="block bg-[#EBEFF2] rounded-[20px] p-5 flex flex-col gap-5 w-[540px] min-h-[390px] hover:shadow-md transition-shadow">
                  <div className="w-[500px] h-[158px] rounded-[10px] overflow-hidden shrink-0">
                    {article.image ? (
                      <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-[#003E60]/10 flex items-center justify-center">
                        <svg className="w-12 h-12 text-[#003E60]/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <h3 className="font-heading text-[32px] leading-[100%] uppercase text-dark">{article.title}</h3>
                  <p className="text-[18px] leading-[120%] text-dark line-clamp-3">{article.excerpt}</p>
                </Link>
              </FadeInView>
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center mt-10">
              <button onClick={loadMore} className="inline-flex items-center px-[60px] py-5 border border-[#99A3AA] text-[#99A3AA] rounded-[10px] text-[16px] hover:bg-[#99A3AA] hover:text-white transition-all">
                {t('articles_page.show_more', 'Show more')}
              </button>
            </div>
          )}
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
