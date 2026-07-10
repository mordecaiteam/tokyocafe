import {
  ArrowUpRight,
  Banknote,
  Clock,
  MapPin,
  Phone,
  ShoppingBag,
} from "lucide-react";

const hours = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday", time: "11:00 AM – 9:30 PM" },
  { day: "Wednesday", time: "11:00 AM – 9:30 PM" },
  { day: "Thursday", time: "11:00 AM – 9:30 PM" },
  { day: "Friday", time: "11:00 AM – 9:30 PM" },
  { day: "Saturday", time: "11:00 AM – 9:30 PM" },
  { day: "Sunday", time: "12:00 PM – 9:00 PM" },
];

const faqs = [
  {
    question: "Do you offer takeout?",
    answer:
      "Yes. Call the restaurant to place your order, or use the restaurant’s available online ordering service.",
  },
  {
    question: "What forms of payment are accepted?",
    answer:
      "The restaurant accepts cash only.",
  },
  {
    question: "Can I order party platters?",
    answer:
      "Yes. Tokyo Cafe offers party trays and sushi platters. Call ahead for availability and preparation time.",
  },
];

const address =
  "Tokyo Cafe 451 New Britain Ave, Newington, CT 06111";

const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  address
)}`;

function ContactUs() {
  return (
    <main className="bg-[#F8F5F1] text-[#2B2B2B]">
      {/* Hero */}
      <section className="relative isolate min-h-[52vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=1800&q=85"
          alt="Japanese dishes arranged on a restaurant table"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="relative mx-auto flex min-h-[52vh] max-w-7xl items-center px-6 py-24 text-white">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#E2BD6B]">
              Visit Tokyo Cafe
            </p>

            <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-7xl">
              We would love to serve you.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              Find our address, opening hours, phone number, and directions
              below.
            </p>
          </div>
        </div>
      </section>

      {/* Information Cards */}
      <section className="relative z-10 mx-auto -mt-12 max-w-7xl px-6">
        <div className="grid gap-5 md:grid-cols-3">
          <InfoCard
            icon={MapPin}
            eyebrow="Location"
            title="451 New Britain Avenue, Suite F"
            description="Newington, CT 06111"
            href={directionsUrl}
            linkText="Get directions"
          />

          <InfoCard
            icon={Phone}
            eyebrow="Call Us"
            title="860-667-1177"
            description="Call ahead for takeout, questions, or large orders."
            href="tel:8606671177"
            linkText="Call restaurant"
          />

          <InfoCard
            icon={Clock}
            eyebrow="Opening Hours"
            title="Tuesday through Sunday"
            description="Closed on Mondays."
            href="#hours"
            linkText="View full hours"
          />
        </div>
      </section>

      {/* Visit Details */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[0.9fr_1.1fr]">
        <div id="hours">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#B3261E]">
            Plan Your Visit
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Hours and restaurant details.
          </h2>

          <div className="mt-9 overflow-hidden rounded-3xl bg-white shadow-sm">
            {hours.map((item, index) => (
              <div
                key={item.day}
                className={`flex items-center justify-between gap-5 px-6 py-4 ${
                  index !== hours.length - 1
                    ? "border-b border-black/5"
                    : ""
                }`}
              >
                <span className="font-semibold">{item.day}</span>

                <span
                  className={
                    item.time === "Closed"
                      ? "font-medium text-[#B3261E]"
                      : "text-right text-neutral-600"
                  }
                >
                  {item.time}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-start gap-4 rounded-2xl border border-[#C89B3C]/25 bg-[#C89B3C]/10 p-5">
            <Banknote className="mt-0.5 h-6 w-6 shrink-0 text-[#9A711D]" />

            <div>
              <h3 className="font-bold">CASH ONLY</h3>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="overflow-hidden rounded-[2rem] bg-white p-3 shadow-lg">
          <iframe
            title="Map showing Tokyo Cafe in Newington, Connecticut"
            src="https://www.google.com/maps?q=451%20New%20Britain%20Avenue%20Newington%20CT%2006111&output=embed"
            className="min-h-[580px] w-full rounded-[1.5rem] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* Ordering CTA */}
      <section className="bg-[#EFE8DD] px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4A6B4D] text-white">
              <ShoppingBag className="h-6 w-6" />
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-[0.25em] text-[#4A6B4D]">
              Takeout & Large Orders
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Call ahead and we will help you plan your order.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-neutral-600">
              Contact Tokyo Cafe for takeout, party platters, current menu
              availability, allergy questions, or estimated preparation times.
            </p>
          </div>

          <div className="rounded-[2rem] bg-[#292929] p-8 text-white md:p-12">
            <p className="text-white/60">Restaurant phone</p>

            <a
              href="tel:8606671177"
              className="mt-2 block text-3xl font-bold transition hover:text-[#E2BD6B] sm:text-4xl"
            >
              860-667-1177
            </a>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="tel:8606671177"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B3261E] px-7 py-4 font-semibold transition hover:bg-[#921f19]"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 font-semibold transition hover:bg-white/10"
              >
                Open Directions
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#B3261E]">
            Helpful Information
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Before you visit.
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl bg-white p-6 shadow-sm"
            >
              <summary className="cursor-pointer list-none font-bold">
                <div className="flex items-center justify-between gap-5">
                  <span>{item.question}</span>

                  <span className="text-2xl font-light text-[#B3261E] transition group-open:rotate-45">
                    +
                  </span>
                </div>
              </summary>

              <p className="mt-4 max-w-3xl leading-7 text-neutral-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}

function InfoCard({
  icon: Icon,
  eyebrow,
  title,
  description,
  href,
  linkText,
}) {
  return (
    <article className="flex flex-col rounded-3xl bg-white p-7 shadow-xl">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#B3261E]/10 text-[#B3261E]">
        <Icon className="h-5 w-5" />
      </div>

      <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-[#4A6B4D]">
        {eyebrow}
      </p>

      <h2 className="mt-2 text-xl font-bold">{title}</h2>

      <p className="mt-3 flex-1 leading-7 text-neutral-600">{description}</p>

      <a
        href={href}
        className="group mt-6 inline-flex items-center gap-2 font-semibold text-[#B3261E]"
      >
        {linkText}
        <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
      </a>
    </article>
  );
}

export default ContactUs;