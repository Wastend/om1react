import { NewsMeta } from './NewsMeta';
import thunderIcon from '../assets/social/thunder.svg';

const list = [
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

export function CompanyNewsSection() {
  return (
    <section className="px-3 pb-3 md:px-4">
      <div className="mb-4 mt-6 text-center text-[14px] uppercase tracking-[0.2em] text-[rgba(78,69,45,0.8)]">новости компании</div>
      <div className="grid items-start gap-6 rounded-md bg-white/80 p-4 lg:grid-cols-[1.1fr_1fr_240px] lg:p-8">
        <article className="rounded-md border-b border-black/10 bg-white pb-4">
          <a href="#company-main" className="link-hover block">
            <img
              src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/yif58ryj_expires_30_days.png"
              alt="Главная новость"
              className="w-full rounded-md object-cover"
            />
          </a>
          <div className="space-y-3 p-3 pb-0">
            <h3 className="news-heading text-[24px] leading-tight text-[#000]">
              <a href="#company-main" className="link-hover">
                Омскую область накроет серия затяжных дождей и гроз: как долго они продлятся?
              </a>
            </h3>
            <NewsMeta date="1 августа, 10:25" tags={['Погода в Омске']} />
          </div>
        </article>

        <div className="space-y-6">
          {list.map((item, index) => (
            <article key={`${item.title}-${index}`} className="space-y-2 border-b border-black/10 pb-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="news-heading text-xl leading-snug text-[#000]">
                  <a href={`#company-news-${index + 1}`} className="link-hover">
                    {item.title}
                  </a>
                </h3>
                {index % 2 === 0 ? <img src={thunderIcon} alt="" className="mt-1 h-3 w-3 flex-none" /> : null}
              </div>
              <NewsMeta date="1 августа, 10:25" tags={item.tags} />
            </article>
          ))}
        </div>

        <aside className="min-h-56 self-stretch rounded-md bg-[#F2C10D]" />
      </div>
    </section>
  );
}
