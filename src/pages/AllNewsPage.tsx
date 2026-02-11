import { useEffect } from 'react';
import { TopTopics } from '../components/TopTopics';
import messageIcon from '../assets/social/message.svg';

interface NewsItem {
  id: string;
  title: string;
  image: string;
  date: string;
  views: number;
  tags: string[];
}

const august1: NewsItem[] = [
  {
    id: 'a1-1',
    title: 'В Омске запускают дополнительные рейсы к Левобережью с 5 августа',
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/puc042sf_expires_30_days.png',
    date: '1 августа, 10:25',
    views: 42,
    tags: ['Транспорт', 'Город'],
  },
  {
    id: 'a1-2',
    title: 'На улице Маркса перекроют одну полосу: как изменится движение',
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/1472yr1c_expires_30_days.png',
    date: '1 августа, 10:25',
    views: 18,
    tags: ['Город'],
  },
  {
    id: 'a1-3',
    title: 'В парках Омска на выходных пройдут бесплатные семейные фестивали',
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/0nxcr3fn_expires_30_days.png',
    date: '1 августа, 10:25',
    views: 267,
    tags: ['Афиша', 'Выходные', 'Семья'],
  },
];

const august2: NewsItem[] = [
  {
    id: 'a2-1',
    title: 'Авангард объявил состав на предсезонный турнир в Сочи',
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/puc042sf_expires_30_days.png',
    date: '2 августа, 09:10',
    views: 91,
    tags: ['Спорт', 'Хоккей'],
  },
  {
    id: 'a2-2',
    title: 'В центре Омска открылся новый коворкинг для малого бизнеса',
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/puc042sf_expires_30_days.png',
    date: '2 августа, 09:42',
    views: 37,
    tags: ['Бизнес', 'Недвижимость', 'Стартапы'],
  },
  {
    id: 'a2-3',
    title: 'Синоптики пообещали потепление до +27 в начале следующей недели',
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/puc042sf_expires_30_days.png',
    date: '2 августа, 10:05',
    views: 74,
    tags: ['Погода'],
  },
  {
    id: 'a2-4',
    title: 'На Левом берегу построят новый сквер с детской площадкой',
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/puc042sf_expires_30_days.png',
    date: '2 августа, 10:27',
    views: 53,
    tags: ['Благоустройство', 'Город', 'Дети', 'Проекты'],
  },
  {
    id: 'a2-5',
    title: 'Омские школьники выиграли всероссийскую олимпиаду по химии',
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/puc042sf_expires_30_days.png',
    date: '2 августа, 11:03',
    views: 128,
    tags: ['Образование', 'Школа'],
  },
  {
    id: 'a2-6',
    title: 'В Омской области вырос спрос на внутренний туризм',
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/puc042sf_expires_30_days.png',
    date: '2 августа, 11:46',
    views: 64,
    tags: ['Туризм', 'Регион', 'Лето'],
  },
  {
    id: 'a2-7',
    title: 'Муниципальные поликлиники переходят на новый график записи',
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/puc042sf_expires_30_days.png',
    date: '2 августа, 12:18',
    views: 45,
    tags: ['Здоровье'],
  },
  {
    id: 'a2-8',
    title: 'В Омске запускают конкурс дворовых инициатив с грантами до 1 млн',
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/puc042sf_expires_30_days.png',
    date: '2 августа, 13:02',
    views: 82,
    tags: ['Общество', 'Гранты', 'Дворы', 'Инициативы'],
  },
];

function NewsRow({ item }: { item: NewsItem }) {
  return (
    <article className="flex gap-3 border-b border-black/10 pb-4 sm:gap-5">
      <a href={`#${item.id}`} className="link-hover block flex-shrink-0">
        <img src={item.image} alt={item.title} className="h-[84px] w-[120px] rounded-[10px] object-cover sm:h-[100px] sm:w-[150px]" />
      </a>

      <div className="min-w-0 space-y-3">
        <h3 className="news-heading text-[14px] leading-[130%] text-[#000] sm:text-[16px]">
          <a href={`#${item.id}`} className="link-hover">
            {item.title}
          </a>
        </h3>

        <div className="flex flex-wrap items-center gap-2 text-[14px] text-[rgba(0,0,0,0.7)]">
          <span>{item.date}</span>
          <span className="text-[rgba(0,0,0,0.5)]">·</span>
          <span className="inline-flex items-center gap-1 text-[rgba(0,0,0,0.7)]">
            <img src={messageIcon} alt="" className="h-4 w-4" />
            {item.views}
          </span>
          {item.tags.map((tag) => (
            <a
              key={`${item.id}-${tag}`}
              href={`#tag-${encodeURIComponent(tag)}`}
              className="rounded-full bg-[#D7CFBD4D] px-[10px] py-[6px] text-[14px] text-[rgba(0,0,0,0.5)] no-underline transition-colors hover:bg-[#D6CFBC]"
            >
              {tag}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

function DayBlock({ date, items }: { date: string; items: NewsItem[] }) {
  return (
    <section className="rounded-[6px] bg-white p-5">
      <h2 className="mb-5 text-[20px] font-bold leading-[110%] text-[#000]">{date}</h2>
      <div className="space-y-5">
        {items.map((item) => (
          <NewsRow key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export function AllNewsPage() {
  useEffect(() => {
    document.title = 'Все новости';
  }, []);

  return (
    <>
      <TopTopics />

      <section className="px-3 pb-6 md:px-4">
        <div className="mx-auto grid max-w-[1240px] gap-4 min-[992px]:grid-cols-[1fr_240px]">
          <div className="w-full space-y-3">
            <DayBlock date="1 августа" items={august1} />
            <DayBlock date="2 августа" items={august2} />

            <button className="w-full rounded-[6px] bg-gradient-to-r from-[#94C01F] to-[#22A84F] px-6 py-3 text-[18px] font-bold text-white transition hover:opacity-90">
              Загрузить ещё
            </button>
          </div>

          <aside className="hidden min-[992px]:block">
            <div className="sticky top-3 h-[400px] rounded-[6px] bg-[#F2C10D]" />
          </aside>
        </div>
      </section>
    </>
  );
}
