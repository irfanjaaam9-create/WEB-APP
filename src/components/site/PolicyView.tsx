export default function PolicyView({ title, summary, content }: { title: string; summary?: string; content: string }) {
  return (
    <div className="bg-paper pb-24 pt-40 md:pt-48">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="eyebrow text-steel">Policy</div>
          <h1 className="h-display mt-5 text-4xl sm:text-5xl">{title}</h1>
          {summary && <p className="mt-4 text-sm text-steel">{summary}</p>}
        </div>
        <div
          className="text-[17px] leading-8 text-ink/80 lg:col-span-7 lg:col-start-6 [&_h2]:mt-10 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-ink [&_h2:first-child]:mt-0 [&_h3]:mt-6 [&_h3]:font-semibold [&_li]:mt-2 [&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-3 [&_strong]:text-ink [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </div>
  );
}
