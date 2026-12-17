import SectionHeading from "@/components/SectionHeading";
import { getDictionary } from "@/lib/preferences";

// A short introduction set large, like a magazine standfirst.
export default function About() {
  const { about } = getDictionary();

  return (
    <section id="about" className="container-site py-20 lg:py-28">
      <SectionHeading number={4} title={about.title} />

      <p
        data-reveal
        className="max-w-4xl text-2xl font-light leading-snug text-soft sm:text-[1.75rem]"
      >
        {about.body}
      </p>
    </section>
  );
}
