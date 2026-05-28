import { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const pillars = [
  {
    title: "Project-Centric Practical Labs",
    desc: "Deep hands-on application training based on live industrial code architectures.",
  },
  {
    title: "Environment & Software Provisioning",
    desc: "Complete guidance on setting up up-to-date engineering tools and local development environments.",
  },
  {
    title: "Comprehensive Learning Assets",
    desc: "Full digital libraries, study guides, and curated presentation notes for easy reference.",
  },
  {
    title: "On-Demand Session Archives",
    desc: "Full high-definition recordings of every live class to enable self-paced review and permanent knowledge retention.",
  },
  {
    title: "Certified Exam Assurance",
    desc: "Targeted preparation mapping with a 100% success framework for major global IT certifications.",
  },
  {
    title: "Professional Resume Engineering",
    desc: "Technical resume crafting to align seamlessly with current ATS filters and hiring team standards.",
  },
  {
    title: "Simulated Technical Screenings",
    desc: "Rigorous mock interviews mimic real corporate rounds, providing constructive behavioral and logic feedback.",
  },
  {
    title: "Live Interview Intervention",
    desc: "Real-time coaching and tactical support preparation when tracking active hiring pipelines.",
  },
  {
    title: "Strategic Job Assistance & References",
    desc: "Direct candidate sourcing networks and curated referrals to match technical roles.",
  },
  {
    title: "On-the-Job Technical Support",
    desc: "Dedicated post-placement guidance to help you navigate real corporate project challenges during your first critical months.",
  },
];

export const Placement = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="placements" aria-labelledby="placements-heading" className="section-surface section-y content-lazy">
      <div className="container-tight">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-primary/18 bg-primary-soft/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-primary shadow-soft sm:px-4 sm:py-1.5 sm:text-xs">
            Career Launch Framework
          </span>
          <h2
            id="placements-heading"
            className="mt-5 text-balance text-3xl font-bold tracking-[-0.03em] text-foreground sm:mt-6 sm:text-4xl md:text-5xl md:leading-[1.15]"
          >
            10 Pillars of Dedicated Career & Technical Mentorship
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-[1.65] text-muted-foreground sm:mt-6 sm:text-base md:text-lg md:leading-relaxed">
            Instead of generic courses, we provide a structured, high-touch support ecosystem for our early batches. 
            Every student is guided through 10 essential operational pillars to ensure technical competency and confidence.
          </p>
        </Reveal>

        {/* Highlights trust banner */}
        <Reveal delay={80} className="mx-auto mt-10 max-w-4xl">
          <div className="grid grid-cols-1 gap-2 rounded-3xl border border-border/55 bg-card/45 p-4 text-center sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border/40 sm:p-5">
            {[
              "Maximum 15 students per batch",
              "1-on-1 direct expert access",
              "Post-placement job support",
            ].map((point) => (
              <div key={point} className="flex items-center justify-center gap-2.5 px-4 py-2 sm:py-1">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" aria-hidden />
                <span className="text-xs font-semibold text-foreground/90 sm:text-sm">{point}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* 10 Pillars Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-6 sm:mt-16">
          {pillars.map((pillar, idx) => (
            <Reveal 
              key={pillar.title} 
              delay={idx * 40}
              className={cn(idx >= 4 && !isExpanded && "hidden sm:block")}
            >
              <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-border/55 bg-card/95 p-5 shadow-card transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/22 hover:shadow-elevated sm:rounded-3xl sm:p-6 lg:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-wider text-primary/45 group-hover:text-primary transition-colors duration-300">
                      {(idx + 1).toString().padStart(2, '0')}
                    </span>
                    <div className="h-1.5 w-1.5 rounded-full bg-border group-hover:bg-primary transition-colors duration-300" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold tracking-tight text-foreground sm:text-base lg:text-lg">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm lg:text-[15px]">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Mobile Expand / Collapse Button */}
        <Reveal delay={100} className="mt-8 flex justify-center sm:hidden">
          <Button
            onClick={() => setIsExpanded(!isExpanded)}
            variant="outline"
            className="group w-full max-w-[260px] gap-2 rounded-full border-border/80 bg-card/90 text-xs font-semibold text-primary shadow-soft backdrop-blur-md transition-all active:scale-95 py-5"
          >
            {isExpanded ? (
              <>
                Show Less
                <ChevronUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </>
            ) : (
              <>
                Show All 10 Pillars
                <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </>
            )}
          </Button>
        </Reveal>
      </div>
    </section>
  );
};
