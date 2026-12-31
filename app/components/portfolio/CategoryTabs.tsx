type CategoryTabsProps = {
  categories: { key: string; label: string }[];
  activeCategory: string;
  onSelect: (category: string) => void;
};

// Outlined pills in the same style as the nav and language toggle
export default function CategoryTabs({
  categories,
  activeCategory,
  onSelect,
}: CategoryTabsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => {
        const isActive = activeCategory === category.key;

        return (
          <button
            key={category.key}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(category.key)}
            className={`rounded-full border-2 border-foreground px-5 py-2 text-sm font-semibold transition-colors ${
              isActive
                ? "bg-foreground text-background"
                : "bg-white text-foreground hover:bg-accent"
            }`}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
