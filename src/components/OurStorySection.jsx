import { MEDIA_ASSETS } from '../data/products';

export default function OurStorySection() {
  return (
    <section className="bg-[#FAF8F4] border-b border-[rgba(31,30,28,0.08)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Converted High-Resolution Story Picture (9:16 portrait, uncropped) */}
          <div className="lg:col-span-6">
            <div className="w-full max-w-[380px] sm:max-w-[430px] lg:max-w-[460px] mx-auto overflow-hidden rounded-sm border border-[rgba(198,161,91,0.4)] bg-white shadow-[0_24px_60px_-28px_rgba(31,30,28,0.22)]">
              <img
                src={MEDIA_ASSETS.storyImage}
                alt="The Story Behind Marjani — A Treasure of Nature, Made with Love"
                referrerPolicy="no-referrer"
                className="w-full h-auto block object-contain"
              />
            </div>
          </div>

          {/* Editorial Story Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534]">
              About Us
            </p>

            <h1 className="font-display text-4xl sm:text-5xl font-medium leading-[1.1] text-[#1F1E1C] text-balance">
              The Story Behind Marjani
            </h1>

            <div className="w-14 h-[1px] bg-[#C6A15B]" aria-hidden="true" />

            <div className="space-y-4 text-base leading-[1.78] text-[#5C5852]">
              <p>
                Our name comes from the ancient word for{' '}
                <em className="text-[#1F1E1C] font-medium">coral</em> — a rare,
                vibrant treasure found deep within the ocean. In nature, coral
                takes time to grow into something beautiful, strong, and
                entirely unique.
              </p>
              <p>
                We bring that same philosophy to our brand. We do not believe in
                mass production. Instead, we treat every piece of clothing and
                every item of handmade jewelry like a piece of ocean coral:
                carefully crafted, rich in color, and one-of-a-kind.
              </p>
              <p>
                Marjani is made for those who appreciate natural beauty, slow
                craftsmanship, and individual style. Thank you for being a part
                of our story and carrying a piece of our treasure with you.
              </p>
            </div>

            <div className="pt-4 grid grid-cols-2 gap-6 border-t border-[rgba(31,30,28,0.1)]">
              <div>
                <p className="font-display text-2xl font-medium text-[#1F1E1C]">
                  A Treasure of Nature
                </p>
                <p className="text-sm text-[#5C5852] mt-1">
                  Inspired by rare ocean coral
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-medium text-[#1F1E1C]">
                  Made with Love
                </p>
                <p className="text-sm text-[#5C5852] mt-1">
                  Slow craftsmanship, never mass produced
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
