import {
  MapPin,
  Phone,
  Clock,
  CreditCard,
  ArrowRight,
  Star,
} from "lucide-react";

const featuredDishes = [
  {
    title: "Fresh Sushi Rolls",
    description: "Classic and specialty rolls made fresh to order.",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Hibachi Favorites",
    description: "Grilled Japanese favorites with bold, savory flavor.",
    image:
      "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Lunch Specials",
    description: "Quick, satisfying meals perfect for lunch breaks.",
    image:
      "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=900&q=80",
  },
];

const menuPreview = [
  "Sushi Rolls",
  "Kitchen Entrees",
  "Lunch Specials",
  "Bento Boxes",
  "Party Platters",
  "Drinks & Desserts",
];

function Home() {
  return (
    <main className="min-h-screen bg-[#F8F5F1] text-[#2B2B2B]">
      {/* Hero */}
      <section className="relative min-h-[90vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1617196034183-421b4917c92d?auto=format&fit=crop&w=1600&q=80"
            alt="Japanese sushi platter"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-7xl flex-col justify-center px-6 py-24 text-white">
          <p className="mb-4 w-fit rounded-full border border-[#E2BD6B] bg-[#E2BD6B] px-4 py-2 text-sm font-semibold text-[#2B2B2B] shadow-sm">
            Authentic Connecticut Japanese Cuisine
          </p>

          <h1 className="max-w-3xl text-5xl font-bold tracking-tight md:text-7xl">
            Tokyo Cafe
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85 md:text-xl">
            Fresh sushi, hibachi, bento boxes, lunch specials, and Japanese
            kitchen favorites served in a cozy local café setting.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="/menu"
              className="rounded-full bg-[#B3261E] px-8 py-4 text-center font-semibold text-white transition hover:bg-[#921f19]"
            >
              View Menu
            </a>

            <a
              href="tel:8606671177"
              className="rounded-full border border-white/40 bg-white/10 px-8 py-4 text-center font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="relative z-20 mx-auto -mt-16 max-w-6xl px-6">
        <div className="grid gap-4 rounded-3xl bg-white p-5 shadow-xl md:grid-cols-4">
          <InfoCard icon={<Clock />} label="Hours" value="
          Open Daily 11AM - 10PM Except Mondays" />
          <InfoCard icon={<MapPin />} label="Location" value="451 New Britain Ave, Newington, CT 06111" />
          <InfoCard icon={<Phone />} label="Phone" value="860-667-1177" />
          <InfoCard icon={<CreditCard />} label="Payment" value="Cash Only" />
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#B3261E]">
              Customer Favorites
            </p>
            <h2 className="text-4xl font-bold md:text-5xl">
              Fresh, comforting, and made to order.
            </h2>
          </div>

          <a
            href="/menu"
            className="group flex items-center gap-2 font-semibold text-[#B3261E]"
          >
            Explore full menu
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {featuredDishes.map((dish) => (
            <article
              key={dish.title}
              className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={dish.image}
                alt={dish.title}
                className="h-64 w-full object-cover"
              />
              <div className="p-7">
                <h3 className="text-2xl font-bold">{dish.title}</h3>
                <p className="mt-3 leading-7 text-neutral-600">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* About Preview */}
      <section className="bg-[#EFE8DD] px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#4A6B4D]">
              About Tokyo Café
            </p>
            <h2 className="text-4xl font-bold md:text-5xl">
              A cozy local spot for Japanese classics.
            </h2>
            <p className="mt-6 leading-8 text-neutral-700">
              Tokyo Cafe brings together fresh sushi, comforting kitchen dishes,
              hibachi favorites, and lunch specials in a relaxed neighborhood
              setting. Whether you are stopping in for a quick bite or ordering
              for the family, the menu is built around simple, satisfying
              Japanese favorites.
            </p>

            <a
              href="/about"
              className="mt-8 inline-flex rounded-full bg-[#2B2B2B] px-7 py-4 font-semibold text-white transition hover:bg-black"
            >
              Learn More
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <img
              src="https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80"
              alt="Sushi"
              className="h-72 rounded-3xl object-cover shadow-lg"
            />
            <img
              src="https://images.unsplash.com/photo-1615361200141-f45040f367be?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Sushi"
              className="mt-10 h-72 rounded-3xl object-cover shadow-lg sm:mt-20"
            />
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#B3261E]">
            Explore The Menu
          </p>
          <h2 className="text-4xl font-bold md:text-5xl">
            Something for every craving.
          </h2>
          <p className="mt-5 leading-8 text-neutral-600">
            Browse sushi, rolls, hibachi, bento boxes, party platters, lunch
            specials, drinks, and desserts.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {menuPreview.map((item) => (
            <a
              key={item}
              href="/menu"
              className="group flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center gap-3">
                <Star className="h-5 w-5 text-[#C89B3C]" />
                <span className="font-semibold">{item}</span>
              </div>
              <ArrowRight className="h-4 w-4 text-[#B3261E] transition group-hover:translate-x-1" />
            </a>
          ))}
        </div>
      </section>

      {/* Visit CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#2B2B2B] text-white">
          <div className="grid md:grid-cols-2">
            <div className="p-10 md:p-14">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#C89B3C]">
                Visit Us
              </p>
              <h2 className="text-4xl font-bold">Ready for your next order?</h2>
              <p className="mt-5 leading-8 text-white/75">
                Call ahead, view the menu, or get directions to Tokyo Cafe.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="tel:8606671177"
                  className="rounded-full bg-[#B3261E] px-7 py-4 text-center font-semibold transition hover:bg-[#921f19]"
                >
                  Call 860-667-1177
                </a>

                <a
                  href="/contactus"
                  className="rounded-full border border-white/25 px-7 py-4 text-center font-semibold transition hover:bg-white/10"
                >
                  Get Directions
                </a>
              </div>
            </div>

            <img
              src="https://images.unsplash.com/photo-1636425730695-febe95eda12e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Japanese restaurant table"
              className="h-full min-h-[360px] w-full object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoCard({ icon, label, value }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-[#F8F5F1] p-5">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#B3261E]/10 text-[#B3261E]">
        {icon}
      </div>

      <div>
        <p className="text-sm text-neutral-500">{label}</p>
        <p className="font-bold">{value}</p>
      </div>
    </div>
  );
}

export default Home;

