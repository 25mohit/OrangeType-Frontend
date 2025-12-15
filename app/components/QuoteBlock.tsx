type QuoteBlockProps = {
  line1?: string;
  line2?: string;
};

export default function QuoteBlock({
  line1 = "i tried to act serious today but my brain went on a lunch break",
  line2 = "even my wifi has better mood swings than me",
}: QuoteBlockProps) {
  return (
    <div className="relative mx-auto w-full max-w-7xl px-6">
      <div className="flex items-start gap-5">
        <div className="mt-3 h-16 w-[3px] rounded-full bg-white/60" />
        <div className="select-none text-balance text-4xl font-light leading-tight tracking-tight text-white/30 md:text-6xl">
          <div>{line1}</div>
          <div>{line2}</div>
        </div>
      </div>
    </div>
  );
}
