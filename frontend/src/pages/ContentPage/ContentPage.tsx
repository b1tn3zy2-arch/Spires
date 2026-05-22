import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getSiteContent } from '../../api/endpoints';
import FadeInView from '../../components/FadeInView';
import Button from '../../components/Button';
import Loader from '../../components/Loader';

const pageConfig: Record<string, { titleKey: string; backPath: string }> = {
  'privacy_policy': { titleKey: 'privacy_page.title', backPath: '/' },
  'personal_data': { titleKey: 'Обработка персональных данных', backPath: '/' },
  'user_agreement': { titleKey: 'Пользовательское соглашение', backPath: '/' },
};

export default function ContentPage() {
  const { key } = useParams<{ key: string }>();
  useTranslation();

  const { data, isLoading } = useQuery({
    queryKey: ['site-content', key],
    queryFn: () => getSiteContent(key!),
    enabled: !!key,
  });

  const config = key ? pageConfig[key] : null;

  if (isLoading) return <Loader />;
  if (!config) return (
    <main className="py-20 text-center">
      <p className="text-gray-text">Страница не найдена</p>
      <div className="mt-6"><Button to="/" variant="primary">На главную</Button></div>
    </main>
  );

  return (
    <main className="py-14">
      <div className="max-w-container mx-auto px-5">
        <FadeInView>
          <Link to={config.backPath} className="text-primary hover:underline mb-6 inline-block">&larr; Назад</Link>
          <h1 className="text-section mb-8">{data?.title || config.titleKey}</h1>
          <div className="prose prose-gray max-w-3xl leading-relaxed whitespace-pre-line text-gray-text">
            {data?.content || 'Содержимое не добавлено. Заполните его через панель администратора.'}
          </div>
          <div className="mt-10">
            <Button to={config.backPath} variant="primary">Вернуться на главную</Button>
          </div>
        </FadeInView>
      </div>
    </main>
  );
}
