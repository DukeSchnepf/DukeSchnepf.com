import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap } from 'lucide-react';
import { education, fellowships } from '@/config/education.config';

gsap.registerPlugin(ScrollTrigger);

function Education({ id }: { id?: string }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from('.edu-header > *', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.utils.toArray<HTMLElement>('.edu-card').forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
          y: 24,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative section-padding text-white overflow-hidden"
    >
      <div className="aurora-blob bg-aurora-mint/10 top-1/4 -right-32 w-[420px] h-[420px]" aria-hidden />

      <div className="relative z-10 container-wide">
        {/* Header */}
        <div className="edu-header max-w-3xl mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-aurora-gold font-mono uppercase tracking-[0.3em] mb-4">
            <span className="h-px w-8 bg-aurora-gold/60" />
            Education
          </div>
          <h2 className="font-display text-display-2 font-bold">
            Always <span className="text-aurora-static">learning.</span>
          </h2>
          <p className="mt-4 text-text-secondary text-base md:text-lg leading-relaxed">
            Computer science and machine learning at Bellevue College, alongside certifications, AI fellowships, and mentorship programs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
          {/* Degrees & certifications */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {education.map((item) => (
              <article
                key={`${item.school}-${item.credential}`}
                className="edu-card glass-card glass-card-hover rounded-2xl p-5 md:p-6"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-aurora-gold">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <span className="inline-flex items-center rounded-full bg-aurora-gold/10 px-2.5 py-1 text-xs font-mono text-aurora-gold border border-aurora-gold/20">
                    {item.start} – {item.end}
                  </span>
                </div>
                <h3 className="font-display text-lg md:text-xl font-semibold text-white">
                  {item.credential}
                </h3>
                <div className="mt-1 text-aurora-violet font-medium">{item.school}</div>
                {item.details && (
                  <p className="mt-3 text-sm text-text-secondary leading-relaxed">{item.details}</p>
                )}
              </article>
            ))}
          </div>

          {/* Fellowships */}
          <aside className="edu-card lg:col-span-4 glass-card rounded-2xl p-5 md:p-6 h-fit">
            <div className="text-[11px] uppercase tracking-[0.25em] text-text-muted mb-4 font-mono">
              Fellowships &amp; Affiliations
            </div>
            <ul className="space-y-4">
              {fellowships.map((f) => (
                <li key={f.program} className="flex items-start gap-3">
                  <Award className="h-5 w-5 mt-0.5 flex-shrink-0 text-aurora-cyan" />
                  <div>
                    <div className="font-medium text-white">{f.program}</div>
                    <div className="text-sm text-text-muted">{f.role}</div>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Education;
