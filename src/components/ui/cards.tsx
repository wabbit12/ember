import React from "react";
import { cn } from "@/lib/utils";

export interface CardItem {
  id: string | number;
  title: string;
  subtitle: string;
  imageUrl: string;
}

export interface HoverRevealCardsProps {
  items: CardItem[];
  className?: string;
  cardClassName?: string;
}

/**
 * A component that displays a grid of cards with a hover-reveal effect.
 * When a card is hovered or focused, it stands out while others are de-emphasized.
 */
const HoverRevealCards: React.FC<HoverRevealCardsProps> = ({
  items,
  className,
  cardClassName,
}) => {
  return (
    <div
      role="list"
      className={cn(
        "group grid w-full max-w-6xl grid-cols-1 gap-4 p-4 sm:grid-cols-2 md:grid-cols-4",
        className
      )}
    >
      {items.map((item) => (
        <div
          key={item.id}
          role="listitem"
          aria-label={`${item.title}, ${item.subtitle}`}
          tabIndex={0}
          className={cn(
            "relative h-80 cursor-pointer overflow-hidden rounded-2xl",
            "border border-[#c2783a]/25 bg-[#0c0c0c]",
            "shadow-[0_20px_50px_-24px_rgba(0,0,0,0.8)]",
            "transition-all duration-500 ease-in-out",
            "group-hover:scale-[0.98] group-hover:opacity-45",
            "hover:!scale-[1.03] hover:!opacity-100 hover:!border-[#c2783a]/45",
            "focus-visible:!scale-[1.03] focus-visible:!opacity-100 focus-visible:!border-[#c2783a]/45",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2783a]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
            cardClassName
          )}
        >
          {/* Image stays inside the padding box — never under the border */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${item.imageUrl})` }}
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(194,120,58,0.2)_0%,transparent_55%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-black/15" />

          <div className="absolute inset-x-0 bottom-0 z-10 p-6">
            <p className="text-xs font-medium tracking-[0.18em] text-[#e8a86a] uppercase">
              {item.subtitle}
            </p>
            <h3 className="mt-2 text-xl font-medium tracking-tight text-white md:text-2xl">
              <span className="bg-gradient-to-b from-white via-white to-white/65 bg-clip-text text-transparent">
                {item.title}
              </span>
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HoverRevealCards;
