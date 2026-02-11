import { NewsMeta } from './NewsMeta';

const leftCol = [
  {
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/puc042sf_expires_30_days.png',
    title: 'Сопин опроверг, что разрыв контракта с Ткачёвым — это решение Ги Буше',
  },
  {
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/1472yr1c_expires_30_days.png',
    title: 'Маклауд мечтает вернуться в НХЛ: что ответили в «Авангарде» о его месте в составе?',
  },
];

const rightCol = [
  {
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/mtvgbuw3_expires_30_days.png',
    title: 'Омское мороженое начали поставлять в ещё одну страну',
  },
  {
    image: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/0nxcr3fn_expires_30_days.png',
    title: 'Не только для пенсионеров: топ-5 санаториев Омска и Омской области',
  },
];

function Card({ image, title, idx }: { image: string; title: string; idx: string }) {
  return (
    <article className="flex items-start gap-3">
      <a href={`#news-grid-${idx}`} className="link-hover block">
        <img
          src={image}
          alt={title}
          className="h-[100px] w-[150px] min-h-[100px] min-w-[150px] flex-none rounded-md object-cover max-[420px]:h-20 max-[420px]:w-[120px] max-[420px]:min-h-20 max-[420px]:min-w-[120px]"
        />
      </a>
      <div className="space-y-2">
        <h3 className="news-heading text-xl leading-snug text-[#000]">
          <a href={`#news-grid-${idx}`} className="link-hover">
            {title}
          </a>
        </h3>
        <NewsMeta date="1 августа, 10:25" tags={['Погода в Омске']} />
      </div>
    </article>
  );
}

export function NewsGrid() {
  return (
    <section className="px-3 pb-3 md:px-4">
      <div className="grid gap-8 rounded-md bg-white/80 p-4 lg:grid-cols-2 lg:p-8">
        <div className="space-y-7">
          {leftCol.map((item, index) => (
            <Card key={item.title} image={item.image} title={item.title} idx={`left-${index + 1}`} />
          ))}
        </div>
        <div className="space-y-7">
          {rightCol.map((item, index) => (
            <Card key={item.title} image={item.image} title={item.title} idx={`right-${index + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
