const topics = ['Концерты в Омске', 'Ремонт моста у Телецентра', 'Ситуация с транспортом', 'ХК Авангард'];

export function TopTopics() {
  return (
    <div className="px-3 py-3 md:px-4">
      <div className="no-scrollbar overflow-x-auto lg:overflow-x-visible">
        <div className="flex w-max flex-nowrap gap-2 lg:w-full lg:justify-center">
          {topics.map((topic) => (
            <a
              key={topic}
              href={`#topic-${encodeURIComponent(topic)}`}
              className="whitespace-nowrap rounded-full border border-[#A6A299] bg-chip px-4 py-3 text-left text-[16px] text-[#000] no-underline transition-colors hover:bg-[#D6CFBC]"
            >
              {topic}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
