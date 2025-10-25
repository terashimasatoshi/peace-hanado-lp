interface HighlightBoxProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export function HighlightBox({ title, children, icon }: HighlightBoxProps) {
  return (
    <div className="bg-[#F0F4F2] border-l-4 border-[#9DD0B3] p-8 rounded-r-lg">
      <div className="flex items-start gap-4">
        {icon && <div className="text-[#9DD0B3] flex-shrink-0 mt-1">{icon}</div>}
        <div className="flex-1">
          <h3 className="text-[#2C5F4F] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            {title}
          </h3>
          <div className="text-[#4A5568] leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}
