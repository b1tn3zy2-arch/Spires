import { useTranslation } from 'react-i18next';

const languages = [
  { code: 'ru', label: 'Ru' },
  { code: 'en', label: 'Eng' },
  { code: 'de', label: 'Deu' },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const currentLang = i18n.language?.slice(0, 2);

  return (
    <div className="flex items-center p-[2px] gap-[2px] bg-[#B2BABF] rounded-[10px] h-[33px]">
      {languages.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => i18n.changeLanguage(code)}
          className={`flex items-center justify-center px-[8px] py-[5px] text-[16px] font-normal leading-[120%] rounded-[8px] transition-all ${
            currentLang === code ? 'bg-white text-[#000508]' : 'text-white'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
