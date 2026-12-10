import Description from "@/components/common/description/Description";
import Eyebrow from "@/components/common/eyebrow/Eyebrow";

type Highlight = { label: string; value: string };

export default function AboutHighlights({ items }: { items: Highlight[] }) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-4 border-t border-brand-sky/12 pt-6 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-1.5">
          <Eyebrow as="p" text={item.label} className="text-[11px] tracking-[0.18em] text-brand-sky/60" />
          <Description
            as="p"
            text={item.value}
            variant="muted"
            className="text-sm leading-6 text-brand-white/82"
          />
        </div>
      ))}
    </div>
  );
}
