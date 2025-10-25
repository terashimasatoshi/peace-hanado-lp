interface PullQuoteProps {
  children: React.ReactNode;
  author?: string;
}

export function PullQuote({ children, author }: PullQuoteProps) {
  return (
    <blockquote className="my-8 pl-6 border-l-4 border-[#9DD0B3] italic text-[#2C5F4F]">
      <p className="text-lg leading-relaxed">{children}</p>
      {author && (
        <footer className="mt-3 not-italic opacity-70">
          — {author}
        </footer>
      )}
    </blockquote>
  );
}
