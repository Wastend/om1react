import newLogo from '../assets/new-logo.png';
import { footerSocialLinks } from '../data/socialLinks';
import { Link } from 'react-router-dom';

const categories = ['Бизнес', 'Репортажи', 'Спецпроекты', 'Блоги', 'Погода', 'Политика', 'Недвижимость', 'Происшествия', 'Интервью'];

export function Footer() {
  return (
    <footer className="px-3 pb-10 pt-8 md:px-4">
      <div className="mx-auto max-w-[1240px] space-y-8">
        <div className="grid gap-6 p-1 lg:grid-cols-[1fr_auto_1fr] lg:items-start">
          <a
            href="#home-logo"
            className="footer-logo-wrap order-1 mx-auto inline-flex no-underline lg:order-2"
          >
            <img src={newLogo} alt="Om1" />
          </a>

          <div className="order-2 space-y-3 text-center lg:order-1">
            <div className="flex flex-wrap items-end justify-center gap-3">
              <span className="text-lg !text-[#000]">Редакция</span>
              <a href="tel:+79230492392" className="text-2xl font-bold !text-[#000] no-underline transition-colors hover:text-[#5A5A5A]">
                8 923 049-23-92
              </a>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-base !text-[#000]">доб. 1040,</span>
              <a href="mailto:info@om1.ru" className="text-base !text-[#000] underline decoration-[#000] underline-offset-2 transition-colors hover:text-[#5A5A5A]">
                info@om1.ru
              </a>
            </div>
            <a
              href="#send-news"
              className="inline-flex items-center gap-2 rounded-full border border-[#2AABEE] bg-white px-4 py-2 text-[#2AABEE] no-underline shadow-telegram transition-colors hover:text-[#178ED0]"
            >
              <img src={footerSocialLinks[0].icon} alt="Новость" className="h-5 w-5 rounded-full" />
              Сообщить новость
            </a>
          </div>

          <div className="order-3 space-y-3 text-center">
            <div className="flex flex-wrap items-end justify-center gap-3">
              <span className="text-lg !text-[#000]">Отдел продаж</span>
              <a href="tel:+79230492392" className="text-2xl font-bold !text-[#000] no-underline transition-colors hover:text-[#5A5A5A]">
                8 923 049-23-92
              </a>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-base !text-[#000]">доб. 1011,</span>
              <a href="mailto:info@om1.ru" className="text-base !text-[#000] underline decoration-[#000] underline-offset-2 transition-colors hover:text-[#5A5A5A]">
                info@om1.ru
              </a>
            </div>
            <a
              href="#ad-placement"
              className="inline-flex items-center gap-2 rounded-full border border-[#2AABEE] bg-white px-4 py-2 text-[#2AABEE] no-underline shadow-telegram transition-colors hover:text-[#178ED0]"
            >
              <img src={footerSocialLinks[0].icon} alt="Реклама" className="h-5 w-5 rounded-full" />
              Размещение рекламы
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <Link to="/news" className="rounded-md bg-[#BAB6A9] px-3 py-2 text-[18px] text-[#3E3A30] no-underline transition-colors hover:bg-[#A9A392]">
            Все новости
          </Link>
          {categories.map((item) => (
            <a
              key={item}
              href={`#cat-${encodeURIComponent(item)}`}
              className="rounded-md bg-[#BAB6A9] px-3 py-2 text-[18px] text-[#3E3A30] no-underline transition-colors hover:bg-[#A9A392]"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="mx-auto flex w-fit flex-wrap items-center gap-4 rounded-2xl bg-white px-5 py-3">
          {footerSocialLinks.map((item) => (
            <a key={item.label} href={item.href} className="link-hover inline-flex" aria-label={item.label}>
              <img src={item.icon} alt={item.label} className="h-8 w-8" />
            </a>
          ))}
        </div>

        <div className="grid gap-8 text-[18px] leading-[130%] text-[#000] lg:grid-cols-2">
          <p>
            Сетевое издание Om1.ru (18+) и информационное агентство «Информационное агентство «Om1.ru»» (18+) зарегистрированы
            Роскомнадзором: Эл № ФС77-82896 от 31.03.2022, ИА № ФС77-77930 от 03.03.2020.
            <br />
            <strong>Учредитель:</strong> ООО «СМК Холдинг».
            <br />
            <strong>Юридический адрес:</strong> 644043, г. Омск, ул. Фрунзе, д. 1, корп. 4, помещ. 50П.
            <br />
            <strong>Адрес редакции и отдела продаж:</strong> 644043, г. Омск, ул. Фрунзе, д. 1, корп. 4, помещ. 59П, 10 этаж.
          </p>

          <div className="space-y-3">
            <p>
              Материалы, публикуемые на сайте сетевого издания Om1.ru, предоставлены информационным агентством «Информационное
              агентство «Om1.ru»». На информационном ресурсе применяются{' '}
              <a href="#reco-tech" className="text-[#000] underline decoration-[#000] underline-offset-2 transition-colors hover:text-[#5A5A5A]">
                рекомендательные технологии
              </a>
              .
            </p>
            <a href="#agreement" className="block text-[#000] underline decoration-[#000] underline-offset-2 transition-colors hover:text-[#5A5A5A]">
              Пользовательское соглашение
            </a>
            <a href="#privacy" className="block text-[#000] underline decoration-[#000] underline-offset-2 transition-colors hover:text-[#5A5A5A]">
              Политика по обработке персональных данных
            </a>
            <a href="#support" className="block text-[#000] underline decoration-[#000] underline-offset-2 transition-colors hover:text-[#5A5A5A]">
              Поддержка сайта «А2 Дизайн»
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
