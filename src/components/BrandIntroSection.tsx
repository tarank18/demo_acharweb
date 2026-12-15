import { FeatureIllustration } from './BrandGraphics';

const BRAND_PILLARS = [
  {
    number: '01.',
    title: 'REAL INGREDIENTS',
    description: 'Made with carefully selected ingredients.',
    index: 1 as const,
  },
  {
    number: '02.',
    title: 'TRADITIONAL RECIPES',
    description: 'Inspired by authentic Indian pickle-making traditions.',
    index: 2 as const,
  },
  {
    number: '03.',
    title: 'BIG FLAVOUR ENERGY',
    description: 'A little spoonful that transforms every meal.',
    index: 3 as const,
  },
];

export function BrandIntroSection() {
  return (
    <section className="relative bg-[#173D2D] text-[#FAF6ED] bg-spice-dots-light py-16 sm:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#F2E8D5]/20">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block text-[11px] font-bold tracking-[0.2em] uppercase text-[#E7B95B]">
              THE ACHAAR MANIFESTO
            </span>
            <h2 className="font-display font-black text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.02] tracking-tight text-[#FAF6ED]">
              NOT JUST A PICKLE.
              <br />
              <span className="text-[#E7B95B] italic">IT&apos;S A WHOLE MOOD.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[#F2E8D5]/90 leading-relaxed font-normal">
              From family recipes to your favourite meals, we bring the bold, tangy and spicy
              flavours of Indian kitchens to your table.
            </p>
          </div>
        </div>

        {/* Three Playful Editorial Feature Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 pt-12">
          {BRAND_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="group relative bg-[#102C21] border border-[#F2E8D5]/20 p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#E7B95B] transition-colors duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-sm font-semibold tracking-wider text-[#E7B95B] tabular-nums">
                  {pillar.number}
                </span>
                <div className="transform group-hover:scale-105 transition-transform duration-200">
                  <FeatureIllustration index={pillar.index} />
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#FAF6ED]">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-[#F2E8D5]/80 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
