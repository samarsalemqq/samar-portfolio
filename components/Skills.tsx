import type { CSSProperties } from "react";
import SectionHeading from "@/components/SectionHeading";
import { getDictionary } from "@/lib/preferences";

// Skills grouped by category, as a plain list: the group name in serif and its
// tools beside it. Edit the arrays below to update the site.
const skillGroups = [
  { key: "mobile", skills: ["Swift", "SwiftUI", "React Native", "Expo"] },
  { key: "frontend", skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React"] },
  { key: "backend", skills: ["REST APIs", "Firebase", "Firebase Firestore", "SQL", "JSON"] },
  { key: "cloud", skills: ["AWS Lambda", "Amazon S3", "DynamoDB", "IAM"] },
  { key: "design", skills: ["Figma", "Wireframing", "Prototyping", "Usability Testing"] },
  { key: "tools", skills: ["Git", "GitHub", "Xcode", "VS Code", "Postman", "TestFlight"] },
] as const;

export default function Skills() {
  const { skills: copy } = getDictionary();

  return (
    <section id="skills" className="container-site py-20 lg:py-28">
      <SectionHeading number={5} title={copy.title} description={copy.description} />

      <dl>
        {skillGroups.map(({ key, skills }, index) => (
          <div
            key={key}
            data-reveal
            className="skill-row group grid gap-2 border-t border-charcoal-border py-6 sm:grid-cols-[minmax(0,16rem)_1fr] sm:items-baseline sm:gap-10"
            style={{ "--d": `${index * 70}ms` } as CSSProperties}
          >
            <dt className="font-display text-2xl text-ink transition-[color,transform] duration-500 group-hover:translate-x-3 group-hover:text-accent-light sm:text-3xl">{copy.groups[key]}</dt>
            <dd className="text-lg text-muted transition-colors duration-500 group-hover:text-ink">
              {skills.join(" · ")}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
