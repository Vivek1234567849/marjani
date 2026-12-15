import { WHY_MARJANI_PILLARS } from '../data/products';

export default function WhyMarjaniSection() {
  return (
    <section id="why-marjani" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 pb-12">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534]">
            Our Promise
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C] text-balance">
            Why Choose Marjani
          </h2>
          <p className="text-sm sm:text-base text-[#5C5852]">
            Every piece is guided by four enduring commitments to craft, comfort, and quiet beauty.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {WHY_MARJANI_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="flex flex-col justify-between p-6 sm:p-7 bg-[#FAF8F4] border border-[rgba(31,30,28,0.08)] rounded-sm space-y-5"
            >
              <div className="space-y-3">
                <span className="block font-display text-2xl font-medium text-[#967534] tabular-nums">
                  {pillar.index}.
                </span>
                <h3 className="font-display text-2xl font-medium text-[#1F1E1C] leading-snug">
                  {pillar.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#5C5852]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
