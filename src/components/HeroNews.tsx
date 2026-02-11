import { NewsMeta } from './NewsMeta';
import thunderIcon from '../assets/social/thunder.svg';

const sideNews = [
  {
    title: 'Омскую область накроет серия затяжных дождей и гроз: как долго они продлятся?',
    tags: ['Погода в Омске'],
  },
  {
    title: 'Сопин опроверг, что разрыв контракта с Ткачёвым – это решение Ги Буше',
    tags: ['Авангард'],
  },
  {
    title: 'Поцелуй с фанатом и массовые танцы на сцене: как прошёл концерт группы «Винтаж» в Омске',
    tags: ['ОмскКосмос', 'Концерты в Омске', 'Афиша'],
  },
  {
    title: 'Омскую область накроет серия затяжных дождей и гроз: как долго они продлятся?',
    tags: ['Погода в Омске'],
  },
];

export function HeroNews() {
  return (
    <section className="px-3 pb-3 md:px-4">
      <div className="mx-auto grid gap-4 rounded-md bg-white/80 p-4 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:justify-center lg:gap-8 lg:p-8">
        <article className="rounded-[20px] border-b border-black/10 bg-white pb-4">
          <a href="#news-main" className="link-hover block">
            <img
              src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/yif58ryj_expires_30_days.png"
              alt="Главная новость"
              className="h-56 w-full rounded-t-[20px] object-cover md:h-[300px]"
            />
          </a>
          <div className="space-y-4 p-5 pb-0">
            <h1 className="news-heading text-2xl leading-tight text-[#000]">
              <a href="#news-main" className="link-hover">
                Омскую область накроет серия затяжных дождей и гроз: как долго они продлятся?
              </a>
            </h1>
            <NewsMeta date="1 августа, 10:25" tags={['Погода в Омске']} />
          </div>
        </article>

        <div className="space-y-5">
          {sideNews.map((item, index) => (
            <article key={`${item.title}-${index}`} className="space-y-3 border-b border-black/10 pb-4">
              <div className="flex items-start justify-between gap-2">
                <h2 className="news-heading text-xl leading-snug text-[#000]">
                  <a href={`#news-side-${index + 1}`} className="link-hover">
                    {item.title}
                  </a>
                </h2>
                {index % 2 === 0 ? <img src={thunderIcon} alt="" className="mt-1 h-3 w-3 flex-none" /> : null}
              </div>
              <NewsMeta date="1 августа, 10:25" tags={item.tags} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
