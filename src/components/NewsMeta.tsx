interface NewsMetaProps {
  date: string;
  tags: string[];
}

export function NewsMeta({ date, tags }: NewsMetaProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-[14px] text-[rgba(0,0,0,0.5)]">
      <span>{date}</span>
      <span>·</span>
      {tags.map((tag) => (
        <a
          key={tag}
          href={`#tag-${encodeURIComponent(tag)}`}
          className="rounded-full bg-[#D7CFBD4D] px-3 py-1 no-underline transition-colors hover:bg-[#D6CFBC]"
        >
          {tag}
        </a>
      ))}
    </div>
  );
}
