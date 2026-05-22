import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getArticle } from '../../api/endpoints';
import FadeInView from '../../components/FadeInView';
import ContactSection from '../../components/ContactSection';

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const { data: article } = useQuery({
    queryKey: ['article', slug],
    queryFn: () => getArticle(slug!),
    enabled: !!slug,
    staleTime: 0,
  });

  if (!article) return null;

  return (
    <main className="bg-[#FDFEFF]">
      <div className="w-full px-5 xl:px-[130px] pt-[107px]">
        <span className="text-[#99A3AA] text-[14px] leading-[17px]">Main - Articles - {article.title}</span>
      </div>

      <section className="mt-[77px] pb-[168px]">
        <div className="w-full px-5 xl:px-[130px]">
          <FadeInView>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_540px] gap-8">
              <div>
                <span className="text-[#003E60] text-[16px] leading-[120%]">
                  [ {new Date(article.published_at).toLocaleDateString('en-GB')} ]
                </span>
                {article.author && (
                  <span className="text-[#003E60] text-[16px] ml-5">by {article.author}</span>
                )}
                <h1 className="font-heading text-[64px] leading-[100%] uppercase text-dark mt-5 mb-8">
                  {article.title}
                </h1>
                <div
                  className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:uppercase prose-headings:text-dark prose-p:text-[18px] prose-p:leading-[150%] prose-li:text-[18px] prose-table:w-full prose-table:bg-[#EBEFF2] prose-table:rounded-xl prose-th:bg-[#E4E7EA] prose-th:p-3 prose-th:text-left prose-td:p-3 prose-td:border-t prose-td:border-[#E4E7EA]"
                  dangerouslySetInnerHTML={{ __html: article.content || '' }}
                />
              </div>
              <div className="w-full">
                {article.image && (
                  <img src={article.image} alt={article.title} className="w-full rounded-[20px] object-cover" />
                )}
              </div>
            </div>

            <div className="mt-10">
              <Link to="/articles" className="inline-flex items-center px-[60px] py-5 border border-[#99A3AA] text-[#99A3AA] rounded-[10px] text-[16px] hover:bg-[#99A3AA] hover:text-white transition-all">
                {t('articles_page.back', 'Back to articles')}
              </Link>
            </div>
          </FadeInView>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
