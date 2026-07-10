import { useMemo, useState } from "react";
import {
  Banknote,
  Fish,
  Flame,
  Leaf,
  Phone,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import {
  menuCategories,
  menuSections,
} from "../data/menuData";

import { restaurant } from "../data/restaurantData";

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSections = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return menuSections
      .filter((section) => {
        return (
          selectedCategory === "all" ||
          section.category === selectedCategory
        );
      })
      .map((section) => {
        const filteredItems = section.items.filter((item) => {
          if (normalizedSearch === "") {
            return true;
          }

          const searchableOptionText = item.options
            ?.map((option) =>
              typeof option === "string" ? option : option.name
            )
            .join(" ")
            .toLowerCase();

          return (
            item.name.toLowerCase().includes(normalizedSearch) ||
            item.description
              ?.toLowerCase()
              .includes(normalizedSearch) ||
            section.title.toLowerCase().includes(normalizedSearch) ||
            section.description
              ?.toLowerCase()
              .includes(normalizedSearch) ||
            searchableOptionText?.includes(normalizedSearch)
          );
        });

        return {
          ...section,
          items: filteredItems,
        };
      })
      .filter((section) => section.items.length > 0);
  }, [selectedCategory, searchTerm]);

  const visibleItemCount = filteredSections.reduce(
    (total, section) => total + section.items.length,
    0
  );

  const selectedCategoryTitle =
    selectedCategory === "all"
      ? "Full Menu"
      : menuCategories.find(
          (category) => category.id === selectedCategory
        )?.title;

  function resetFilters() {
    setSelectedCategory("all");
    setSearchTerm("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleCategoryChange(categoryId) {
    setSelectedCategory(categoryId);
    setSearchTerm("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <main className="bg-[#F8F5F1] text-[#2B2B2B]">
    {/* Hero */}
      <section className="relative isolate min-h-[52vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1800&q=85"
          alt="Assorted sushi and Japanese dishes"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="relative mx-auto flex min-h-[52vh] max-w-7xl items-center px-6 py-24 text-white">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#E2BD6B]">
              {restaurant.name} Menu
            </p>

            <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-7xl">
              Find your next favorite dish.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              Browse lunch specials, sushi, hibachi, teriyaki,
              noodles, appetizers, bento boxes, and more.
            </p>
          </div>
        </div>
      </section>

      {/* Restaurant notice */}
      <section className="border-b border-black/5 bg-[#EFE8DD]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Banknote className="mt-1 h-5 w-5 shrink-0 text-[#9A711D]" />

            <div>
              <p className="font-bold">
                {restaurant.payment} at the restaurant
              </p>

              <p className="mt-1 text-sm text-neutral-600">
                Please call to confirm current pricing and availability.
              </p>
            </div>
          </div>

          <a
            href={restaurant.phoneLink}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B3261E] px-6 py-3 font-semibold text-white transition hover:bg-[#921f19]"
          >
            <Phone className="h-4 w-4" />
            Call to Order
          </a>
        </div>
      </section>

      {/* Allergy notice */}
      <section className="mx-auto max-w-7xl px-6 pt-6">
        <div className="rounded-2xl border border-[#B3261E]/15 bg-white p-5 text-sm leading-6 text-neutral-600 shadow-sm">
          Please inform us of any food allergies so we can help adjust your
          order. Items marked “Raw” contain raw fish. Consuming raw or
          undercooked seafood may increase your risk of foodborne illness.
        </div>
      </section>

      {/* Search and category filters */}
      <section className="sticky top-[77px] z-30 border-b border-black/5 bg-[#F8F5F1]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <div className="flex flex-col gap-5">
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />

              <input
                type="text"
                placeholder="Search dishes, sections, or options..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="w-full rounded-full border border-black/10 bg-white py-4 pl-12 pr-12 outline-none transition focus:border-[#B3261E] focus:ring-4 focus:ring-[#B3261E]/10"
              />

              {searchTerm && (
                <button
                  type="button"
                  aria-label="Clear menu search"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 transition hover:text-[#B3261E]"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2">
              <button
                type="button"
                onClick={() => handleCategoryChange("all")}
                className={`shrink-0 rounded-full px-5 py-3 text-sm font-semibold transition ${
                  selectedCategory === "all"
                    ? "bg-[#B3261E] text-white"
                    : "border border-black/10 bg-white text-[#2B2B2B] hover:border-[#B3261E]/40 hover:text-[#B3261E]"
                }`}
              >
                All
              </button>

              {menuCategories.map((category) => {
                const isActive = selectedCategory === category.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleCategoryChange(category.id)}
                    className={`shrink-0 rounded-full px-5 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#B3261E] text-white"
                        : "border border-black/10 bg-white text-[#2B2B2B] hover:border-[#B3261E]/40 hover:text-[#B3261E]"
                    }`}
                  >
                    {category.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Menu content */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#B3261E]">
              {selectedCategoryTitle}
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              {visibleItemCount}{" "}
              {visibleItemCount === 1 ? "item" : "items"}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-neutral-500">
            Some dishes contain multiple choices. Select a section to see its
            available options and prices.
          </p>
        </div>

        {filteredSections.length > 0 ? (
          <div className="space-y-16">
            {filteredSections.map((section) => (
              <MenuSection
                key={section.id}
                section={section}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
            <Search className="mx-auto h-10 w-10 text-neutral-300" />

            <h3 className="mt-5 text-2xl font-bold">
              No menu items found
            </h3>

            <p className="mt-3 text-neutral-600">
              Try another category or search term.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-7 rounded-full bg-[#B3261E] px-6 py-3 font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#292929] px-8 py-14 text-center text-white md:px-14">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#E2BD6B]">
            Ready to Order?
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-bold md:text-5xl">
            Call {restaurant.name} to place your order.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/70">
            Ask about current pricing, availability, party platters, and
            estimated preparation times.
          </p>

          <a
            href={restaurant.phoneLink}
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#B3261E] px-8 py-4 font-semibold transition hover:bg-[#921f19]"
          >
            <Phone className="h-4 w-4" />
            {restaurant.phone}
          </a>
        </div>
      </section>
    </main>
  );
}

function MenuSection({ section }) {
  return (
    <section>
      <div className="mb-7">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#4A6B4D]">
          Menu Section
        </p>

        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          {section.title}
        </h2>

        {section.description && (
          <p className="mt-4 max-w-3xl leading-7 text-neutral-600">
            {section.description}
          </p>
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {section.items.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
          />
        ))}
      </div>
    </section>
  );
}

function MenuItemCard({ item }) {
  const hasSinglePrice = typeof item.price === "number";

  const hasPricedOptions =
    Array.isArray(item.options) &&
    item.options.length > 0 &&
    typeof item.options[0] === "object";

  const hasTextOptions =
    Array.isArray(item.options) &&
    item.options.length > 0 &&
    typeof item.options[0] === "string";

  return (
    <article className="rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-7">
      <div className="flex items-start justify-between gap-5">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-bold sm:text-2xl">
              {item.name}
            </h3>

            {item.tags?.map((tag) => (
              <MenuTag
                key={tag}
                tag={tag}
              />
            ))}
          </div>

          {item.description && (
            <p className="mt-3 leading-7 text-neutral-600">
              {item.description}
            </p>
          )}

          {hasPricedOptions && (
            <div className="mt-6 divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/5 bg-[#F8F5F1]">
              {item.options.map((option) => (
                <div
                  key={option.name}
                  className="flex items-center justify-between gap-5 px-4 py-3"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">
                      {option.name}
                    </span>

                    {option.tags?.map((tag) => (
                      <MenuTag
                        key={`${option.name}-${tag}`}
                        tag={tag}
                      />
                    ))}
                  </div>

                  {typeof option.price === "number" && (
                    <span className="shrink-0 font-bold text-[#B3261E]">
                      ${option.price.toFixed(2)}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          {hasTextOptions && (
            <div className="mt-6 flex flex-wrap gap-2">
              {item.options.map((option) => (
                <span
                  key={option}
                  className="rounded-full bg-[#EFE8DD] px-3 py-2 text-sm font-medium"
                >
                  {option}
                </span>
              ))}
            </div>
          )}
        </div>

        {hasSinglePrice && (
          <p className="shrink-0 text-xl font-bold text-[#B3261E]">
            ${item.price.toFixed(2)}
          </p>
        )}
      </div>
    </article>
  );
}

function MenuTag({ tag }) {
  const tagDetails = {
    popular: {
      label: "Popular",
      icon: Sparkles,
      classes: "bg-[#C89B3C]/15 text-[#8B6419]",
    },
    spicy: {
      label: "Spicy",
      icon: Flame,
      classes: "bg-[#B3261E]/10 text-[#B3261E]",
    },
    vegetarian: {
      label: "Vegetarian",
      icon: Leaf,
      classes: "bg-[#4A6B4D]/10 text-[#4A6B4D]",
    },
    raw: {
      label: "Raw",
      icon: Fish,
      classes: "bg-sky-100 text-sky-700",
    },
  };

  const details = tagDetails[tag];

  if (!details) return null;

  const Icon = details.icon;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${details.classes}`}
    >
      <Icon className="h-3 w-3" />
      {details.label}
    </span>
  );
}

export default Menu;