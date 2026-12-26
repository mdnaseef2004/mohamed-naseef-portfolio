import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../data/education';

export function Education() {
  return (
    <section
      id="education"
      className="relative border-b border-[#F5F6F8]/10 bg-[#151A24]/35 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#4D7CFE]">
              05 / EDUCATION
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-[#F5F6F8] sm:text-5xl">
              Academic Foundation.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#969BA5]">
              Computer applications training paired with a strong mathematics and
              computer science foundation from Tamil Nadu to Karnataka.
            </p>

            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-[#F5F6F8]/12 bg-[#151A24] px-4 py-3">
              <GraduationCap className="h-5 w-5 text-[#4D7CFE]" />
              <span className="text-xs font-medium text-[#F5F6F8]">
                BCA (2023–2026) • Yenepoya Deemed To Be University
              </span>
            </div>
          </motion.div>

          {/* Right Vertical Timeline */}
          <div className="lg:col-span-7">
            <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-[1px] before:bg-gradient-to-b before:from-[#4D7CFE] before:via-[#F5F6F8]/20 before:to-transparent sm:before:left-5">
              {EDUCATION_DATA.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative pl-12 sm:pl-14"
                >
                  {/* Timeline indicator */}
                  <span
                    className={`absolute top-6 left-[11px] flex h-2.5 w-2.5 rounded-full ring-4 ring-[#101114] sm:left-[15px] ${
                      index === 0 ? 'bg-[#4D7CFE]' : 'bg-[#F5F6F8]/50'
                    }`}
                  />

                  <div className="rounded-2xl border border-[#F5F6F8]/12 bg-[#101114] p-6 transition-colors duration-200 hover:border-[#4D7CFE]/50 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#4D7CFE]">
                        {edu.period}
                      </span>
                      {edu.status && (
                        <span className="rounded-full border border-[#F5F6F8]/12 bg-[#151A24] px-3 py-1 text-[11px] font-medium text-[#969BA5]">
                          {edu.status}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#F5F6F8] sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#F5F6F8]/85">
                      {edu.institution}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#969BA5]">
                      {edu.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
