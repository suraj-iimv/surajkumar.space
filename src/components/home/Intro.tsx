import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ProfilePhoto from "@/components/ui/ProfilePhoto";
import { profile } from "@/config/site";

export default function Intro() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-start">
            <ProfilePhoto size={160} className="shrink-0" />
            <div className="max-w-2xl">
              <p className="text-sm text-content-tertiary mb-4 tracking-wide uppercase">
                About me
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-content-primary mb-5">
                Hi, I&apos;m Suraj.
              </h2>
              <p className="text-content-secondary text-base md:text-lg leading-relaxed">
                I&apos;m studying an MBA at IIM Visakhapatnam (2025–27) and based in{" "}
                {profile.location}. I&apos;m interested in consulting, and I use AI tools
                to learn faster and to test ideas.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-2 text-sm text-content-tertiary hover:text-content-primary transition-colors duration-300 group"
              >
                More about me
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
