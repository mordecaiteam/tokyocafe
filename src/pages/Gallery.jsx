import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Camera, X } from "lucide-react";
import { Link } from "react-router-dom";

import {
  galleryCategories,
  galleryImages,
} from "../data/galleryData";

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const filteredImages =
    selectedCategory === "All"
      ? galleryImages
      : galleryImages.filter(
          (image) => image.category === selectedCategory
        );

  const selectedImage =
    selectedImageIndex !== null
      ? filteredImages[selectedImageIndex]
      : null;

  useEffect(() => {
    if (!selectedImage) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedImageIndex(null);
      }

      if (event.key === "ArrowRight") {
        showNextImage();
      }

      if (event.key === "ArrowLeft") {
        showPreviousImage();
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  function showNextImage() {
    setSelectedImageIndex((currentIndex) => {
      if (currentIndex === null || filteredImages.length === 0) {
        return null;
      }

      return (currentIndex + 1) % filteredImages.length;
    });
  }

  function showPreviousImage() {
    setSelectedImageIndex((currentIndex) => {
      if (currentIndex === null || filteredImages.length === 0) {
        return null;
      }

      return (
        (currentIndex - 1 + filteredImages.length) %
        filteredImages.length
      );
    });
  }

  function changeCategory(category) {
    setSelectedCategory(category);
    setSelectedImageIndex(null);
  }

  function getImageSizeClass(index) {
    const pattern = [
      "sm:col-span-2",
      "",
      "",
      "sm:row-span-2",
      "",
      "sm:col-span-2",
      "",
      "sm:row-span-2",
    ];

    return pattern[index % pattern.length];
  }

  return (
    <main className="bg-[#F8F5F1] text-[#2B2B2B]">
      {/* Hero */}
      <section className="relative isolate min-h-[55vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=1800&q=85"
          alt="Japanese dishes and sushi prepared for sharing"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="relative mx-auto flex min-h-[55vh] max-w-7xl items-center px-6 py-24 text-white">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#E2BD6B]">
              Tokyo Cafe Gallery
            </p>

            <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-7xl">
              A closer look at what we serve.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              Explore sushi, Japanese kitchen favorites, party platters,
              and moments from inside the restaurant.
            </p>
          </div>
        </div>
      </section>

      {/* Intro and filters */}
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-20">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#B3261E]/10 text-[#B3261E]">
              <Camera className="h-6 w-6" />
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-[0.25em] text-[#B3261E]">
              Food & Restaurant
            </p>

            <h2 className="mt-4 max-w-2xl text-4xl font-bold md:text-5xl">
              Fresh food deserves to be seen.
            </h2>
          </div>

          <div className="flex max-w-full gap-3 overflow-x-auto pb-2">
            {galleryCategories.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => changeCategory(category)}
                  className={`shrink-0 rounded-full px-5 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#B3261E] text-white"
                      : "border border-black/10 bg-white hover:border-[#B3261E]/40 hover:text-[#B3261E]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery grid */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid auto-rows-[260px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredImages.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setSelectedImageIndex(index)}
              className={`group relative overflow-hidden rounded-3xl text-left shadow-sm ${getImageSizeClass(
                index
              )}`}
            >
              <img
                src={image.image}
                alt={image.alt || image.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent opacity-80 transition group-hover:opacity-100" />

              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E2BD6B]">
                  {image.category}
                </p>

                <h3 className="mt-2 text-xl font-bold">
                  {image.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#EFE8DD] px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#4A6B4D]">
              Visit Tokyo Cafe
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Experience the menu in person.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-neutral-600">
              Browse the full menu or find the restaurant’s location,
              phone number, and opening hours.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
            <Link
              to="/menu"
              className="rounded-full bg-[#B3261E] px-8 py-4 text-center font-semibold text-white transition hover:bg-[#921f19]"
            >
              View Menu
            </Link>

            <Link
              to="/contactus"
              className="rounded-full border border-black/15 px-8 py-4 text-center font-semibold transition hover:bg-black/5"
            >
              Plan Your Visit
            </Link>
          </div>
        </div>
      </section>

      {/* Image modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${selectedImage.title}`}
          onClick={() => setSelectedImageIndex(null)}
        >
          <button
            type="button"
            aria-label="Close image"
            onClick={() => setSelectedImageIndex(null)}
            className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>

          {filteredImages.length > 1 && (
            <>
              <button
                type="button"
                aria-label="View previous image"
                onClick={(event) => {
                  event.stopPropagation();
                  showPreviousImage();
                }}
                className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 md:left-8"
              >
                <ArrowLeft className="h-6 w-6" />
              </button>

              <button
                type="button"
                aria-label="View next image"
                onClick={(event) => {
                  event.stopPropagation();
                  showNextImage();
                }}
                className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 md:right-8"
              >
                <ArrowRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.alt || selectedImage.title}
              className="max-h-[78vh] w-full rounded-2xl object-contain"
            />

            <div className="mt-5 text-center text-white">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E2BD6B]">
                {selectedImage.category}
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                {selectedImage.title}
              </h2>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Gallery;