import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";

import logoAsset from "@/assets/mazaj-logo.png.asset.json";
import { menuImages } from "@/assets/menu";
import {
  ANYTHING_EXTRA_PRICE,
  formatPrice,
  menuCategories,
  type MenuItem,
} from "@/data/menu";
import { cn } from "@/lib/utils";

function MenuCard({ item, priority }: { item: MenuItem; priority: boolean }) {
  const imageUrl = menuImages[item.image];

  return (
    <article className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-menu">
      {imageUrl ? (
        <div className="aspect-[16/10] overflow-hidden bg-card p-5">
          <img
            src={imageUrl}
            alt={item.name}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-contain transition-transform duration-500 hover:scale-[1.025]"
          />
        </div>
      ) : null}

      <div className="px-6 py-5">
        <h3 className="inline-block border-b-2 border-accent pb-1 text-[15px] font-extrabold tracking-tight text-card-foreground">
          {item.name}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>

        {item.variants ? (
          <div className="mt-5 grid grid-cols-3 gap-2">
            {item.variants.map((variant) => (
              <div
                key={variant.size}
                className="rounded-lg bg-secondary px-2 py-3 text-center"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  {variant.size}
                </p>
                <p className="mt-1 text-sm font-extrabold text-primary">
                  {formatPrice(variant.price)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-right text-[15px] font-black tracking-tight text-primary">
            {formatPrice(item.price ?? 0)}
          </p>
        )}
      </div>
    </article>
  );
}

export function MazajMenu() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0]?.id ?? "");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const first = visible[0];
        if (first?.target.id) {
          setActiveCategory(first.target.id);
        }
      },
      { rootMargin: "-165px 0px -62% 0px", threshold: 0 },
    );

    menuCategories.forEach((category) => {
      const section = document.getElementById(category.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    tabRefs.current[activeCategory]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [activeCategory]);

  const goToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    document.getElementById(categoryId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-md">
        <div className="flex justify-center px-4 pb-2 pt-3">
          <img
            src={logoAsset.url}
            alt="MAZAJ Café & Restaurant — Good Food, Great Mood"
            className="h-20 w-auto object-contain sm:h-24"
          />
        </div>

        <nav aria-label="Menu categories" className="border-t border-border/60">
          <div className="no-scrollbar mx-auto flex max-w-6xl gap-2 overflow-x-auto px-3 py-3 sm:px-5">
            {menuCategories.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  ref={(element) => {
                    tabRefs.current[category.id] = element;
                  }}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => goToCategory(category.id)}
                  className={cn(
                    "shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-extrabold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    isActive
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-accent/35",
                  )}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-md px-4 pb-16 pt-7">
        {menuCategories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`${category.id}-title`}
            className="mb-12 scroll-mt-44"
          >
            <div className="mb-5 flex items-end justify-between gap-4">
              <h2
                id={`${category.id}-title`}
                className="text-xl font-black tracking-tight text-primary"
              >
                {category.name}
              </h2>
              <span className="pb-0.5 text-xs font-bold text-muted-foreground">
                {category.items.length} {category.items.length === 1 ? "item" : "items"}
              </span>
            </div>

            <div className="space-y-6">
              {category.items.map((menuItem, index) => (
                <MenuCard
                  key={menuItem.name}
                  item={menuItem}
                  priority={category.id === "soups" && index < 2}
                />
              ))}
            </div>

            {category.id === "cold-sandwiches" ? (
              <aside className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-accent/50 bg-secondary px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Plus className="size-4" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-extrabold text-secondary-foreground">Anything Extra</p>
                </div>
                <p className="text-sm font-black text-primary">
                  {formatPrice(ANYTHING_EXTRA_PRICE)}
                </p>
              </aside>
            ) : null}
          </section>
        ))}
      </main>

      <footer className="border-t border-border/70 px-4 py-8 text-center">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-primary">MAZAJ</p>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Good Food • Great Mood
        </p>
      </footer>
    </div>
  );
}
