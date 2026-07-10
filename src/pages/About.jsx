import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChefHat,
  Heart,
  Leaf,
  Sparkles,
  Utensils,
} from "lucide-react";

const values = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description:
      "Sushi, kitchen entrées, and Japanese favorites prepared with quality ingredients.",
  },
  {
    icon: ChefHat,
    title: "Made to Order",
    description:
      "Each meal is prepared when you order, whether you are dining in or taking it home.",
  },
  {
    icon: Heart,
    title: "Neighborhood Hospitality",
    description:
      "A relaxed local restaurant serving the Newington community.",
  },
  {
    icon: Utensils,
    title: "Something for Everyone",
    description:
      "Choose from sushi, sashimi, hibachi, teriyaki, noodles, fried rice, and more.",
  },
];

const specialties = [
  {
    title: "Signature Rolls",
    description:
      "Creative specialty rolls alongside familiar sushi favorites.",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Hibachi & Teriyaki",
    description:
      "Savory grilled entrées served with comforting Japanese sides.",
    image:
      "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Party Platters",
    description:
      "Sushi platters designed for celebrations, gatherings, and shared meals.",
    image:
      "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=900&q=85",
  },
];

function About() {
  return (
    <main className="bg-[#F8F5F1] text-[#2B2B2B]">
      {/* Hero */}
      <section className="relative isolate min-h-[62vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1800&q=85"
          alt="Fresh sushi arranged on a serving plate"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative mx-auto flex min-h-[62vh] max-w-7xl items-center px-6 py-24 text-white">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-[#E2BD6B]">
              About Tokyo Cafe
            </p>

            <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
              Japanese favorites made for the neighborhood.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              A relaxed local destination for sushi, hibachi, teriyaki, noodles,
              party platters, and comforting Japanese dishes in Newington.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1617196034183-421b4917c92d?auto=format&fit=crop&w=1100&q=85"
            alt="Japanese dishes served together"
            className="h-[540px] w-full rounded-[2rem] object-cover shadow-xl"
          />

          <div className="absolute -bottom-6 -right-3 hidden max-w-xs rounded-3xl bg-[#4A6B4D] p-7 text-white shadow-xl sm:block lg:-right-8">
            <Sparkles className="h-7 w-7 text-[#E2BD6B]" />

            <p className="mt-4 text-xl font-bold">
              Freshly prepared and made to order.
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#B3261E]">
            Our Restaurant
          </p>

          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
            Familiar favorites in a comfortable local setting.
          </h2>

          <p className="mt-6 leading-8 text-neutral-600">
            Tokyo Cafe offers a wide variety of Japanese dishes for lunch,
            dinner, takeout, and special occasions. Guests can choose from sushi
            and sashimi, signature rolls, hibachi combinations, teriyaki,
            noodles, fried rice, appetizers, and party trays.
          </p>

          <p className="mt-5 leading-8 text-neutral-600">
            Whether you are picking up a quick lunch, enjoying dinner with
            family, or ordering sushi for a gathering, Tokyo Cafe aims to make
            the experience simple, welcoming, and satisfying.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B3261E] px-7 py-4 font-semibold text-white transition hover:bg-[#921f19]"
            >
              View the Menu
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href="tel:8606671177"
              className="inline-flex items-center justify-center rounded-full border border-black/15 px-7 py-4 font-semibold transition hover:bg-black/5"
            >
              Call 860-667-1177
            </a>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#EFE8DD] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#4A6B4D]">
              Why Visit Us
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              A welcoming place for Japanese comfort food.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#B3261E]/10 text-[#B3261E]">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-6 text-xl font-bold">{title}</h3>

                <p className="mt-3 leading-7 text-neutral-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#B3261E]">
              Our Specialties
            </p>

            <h2 className="mt-4 max-w-2xl text-4xl font-bold md:text-5xl">
              Find something for every appetite.
            </h2>
          </div>

          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 font-semibold text-[#B3261E]"
          >
            Explore the full menu
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {specialties.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-7">
                <h3 className="text-2xl font-bold">{item.title}</h3>

                <p className="mt-3 leading-7 text-neutral-600">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#292929] px-8 py-16 text-center text-white md:px-16">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#E2BD6B]">
            Visit Tokyo Cafe
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-bold md:text-5xl">
            Ready for your next Japanese meal?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/70">
            Browse the menu, call ahead, or stop by our Newington location.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/menu"
              className="rounded-full bg-[#B3261E] px-8 py-4 font-semibold transition hover:bg-[#921f19]"
            >
              Browse Menu
            </Link>

            <Link
              to="/contactus"
              className="rounded-full border border-white/25 px-8 py-4 font-semibold transition hover:bg-white/10"
            >
              Plan Your Visit
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;