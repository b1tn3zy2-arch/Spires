import { useTranslation } from 'react-i18next';
import Button from './Button';

interface Props {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onPageChange }: Props) {
  const { t } = useTranslation();
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-4 mt-10">
      <Button
        variant="primary"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className="px-5 py-2"
      >
        {t('pagination.prev')}
      </Button>
      <span className="text-gray-text">
        {page} / {totalPages}
      </span>
      <Button
        variant="primary"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        className="px-5 py-2"
      >
        {t('pagination.next')}
      </Button>
    </div>
  );
}
