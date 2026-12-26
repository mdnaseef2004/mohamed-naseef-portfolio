import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, UserRound } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function About() {
  return (
    <section
      id="about"
      className="relative border-b border-[#F5F6F8]/10 bg-[#101114] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-[#F5F6F8]/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#4D7CFE]">
              01 / ABOUT ME
            </p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-[#F5F6F8] sm:text-5xl">
              {PROFILE.about.heading}
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#969BA5]">
            {PROFILE.contact.location}
          </p>
        </motion.div>

        {/* Asymmetric Editorial Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Portrait Placeholder + Core Philosophy Callout */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-[#F5F6F8]/12 bg-[#151A24] p-4 sm:p-5">
              <div className="bg-fine-dots relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#F5F6F8]/10 bg-[#101114] px-6 text-center">
                <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#969BA5]">
                  Editorial Portrait
                </span>
                <span className="absolute top-4 right-4 h-2 w-2 rounded-full bg-[#4D7CFE]" />

                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#F5F6F8]/14 bg-[#151A24]">
                  <UserRound className="h-11 w-11 text-[#969BA5]" strokeWidth={1.4} />
                </div>

                <p className="mt-5 font-display text-base font-semibold text-[#F5F6F8]">
                  {PROFILE.fullName}
                </p>
                <p className="mt-1.5 max-w-[240px] font-mono text-[11px] leading-relaxed text-[#969BA5]">
                  Portrait placeholder — replace with your professional photograph
                </p>

                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between border-t border-[#F5F6F8]/10 pt-3 font-mono text-[10px] text-[#969BA5]">
                  <span>BCA GRADUATE</span>
                  <span>DIGITAL OPERATIONS</span>
                </div>
              </div>
            </div>

            {/* Philosophy Strip */}
            <div className="mt-5 rounded-2xl border border-[#F5F6F8]/10 bg-[#151A24]/60 p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#4D7CFE]">
                <Compass className="h-3.5 w-3.5" />
                <span>Guiding Principle</span>
              </div>
              <p className="mt-2.5 font-display text-lg font-medium leading-snug text-[#F5F6F8]">
                “Technology should not simply look impressive. It should solve
                meaningful problems.”
              </p>
            </div>
          </motion.div>

          {/* Right: Editorial Narrative + Focus Areas */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div className="space-y-6">
              {PROFILE.about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'font-display text-xl font-medium leading-relaxed text-[#F5F6F8] sm:text-2xl'
                      : 'text-base leading-[1.78] text-[#969BA5] sm:text-[17px]'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Areas of Interest */}
            <div className="mt-12 border-t border-[#F5F6F8]/10 pt-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#969BA5]">
                Core Areas of Interest
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {PROFILE.about.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F5F6F8]/12 bg-[#151A24] px-4 py-2 text-xs font-medium text-[#F5F6F8] transition-colors duration-200 hover:border-[#4D7CFE]/70"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4D7CFE]" />
                    {area}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="#experience"
                  className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-[#F5F6F8] transition-colors hover:text-[#4D7CFE]"
                >
                  <span>Explore Experience at Markaz Knowledge City</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
