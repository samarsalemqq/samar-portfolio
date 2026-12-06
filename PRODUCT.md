# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Everyone who evaluates Samar professionally, with no single primary audience (confirmed: "all"):
- Recruiters and hiring managers screening for a Software Engineer role.
- Tech leads and engineers judging her code and projects.
- Potential freelance clients looking for someone to build their app.

The job for every visitor: decide quickly whether Samar can design and ship real mobile apps, then reach her (CV, GitHub, LinkedIn, email).

## Product Purpose

Personal portfolio for Samar Alqahtani, Software Engineer based in Saudi Arabia. It presents her shipped and in-progress apps, work experience, skills and CV. Success means a visitor understands what she builds and contacts her or downloads the CV.

## Positioning

A mobile developer who ships real, published apps (not only practice projects) across both native iOS (Swift / SwiftUI) and cross-platform (React Native / TypeScript).

## Operating Context

- Visitors arrive from the CV, LinkedIn, GitHub or a job application and often skim on a phone.
- Project detail pages act as case studies: overview, role, features, challenges, learnings, screenshots.
- Deployed on Vercel from `main` (https://samar-portfolio-mu.vercel.app).

## Capabilities and Constraints

- Stack: Next.js 14 App Router, TypeScript, Tailwind CSS, lucide-react / react-icons. Content lives in `data/` (`projects.ts`, `siteConfig.ts`).
- Sections: Home, Projects, Experience, About, Skills, Contact.
- English and Arabic (right-to-left), switched by a button; English is the default. Text lives in `data/i18n.ts` and `data/projects.ar.ts`.
- Dark and light mode, switched by a button; dark is the default.
- Projects with `published: false` are hidden. A link set to `"#"` means "no public link" and must not render a button (Riyadh Dictionary's code is private).

## Brand Commitments

- Title is "Software Engineer" everywhere (site, CV, LinkedIn).
- StepAware is always described as an app for "blind people".
- Riyadh Dictionary: designed and built by Samar, published on the App Store only.

## Evidence on Hand

- Published projects: Suhail (featured; UI/UX + SwiftUI), Riyadh Dictionary (App Store), StepAware (graduation project).
- Hidden drafts: Steepish, Language Games, Talaq.
- App icons in `public/images/projects/icons/`, screenshots in `public/images/projects/`, CV in `public/cv/`.
- Experience: King Salman Global Academy (Mobile Application Developer), Saudi Electricity Company (intern), Apple Developer Academy.
- No testimonials, user counts, download numbers or performance metrics exist. Never invent numbers or claims Samar did not write.

## Product Principles

1. Real, shipped work leads; every claim must be true and checkable (App Store link, GitHub).
2. Show both sides of her range: native iOS and cross-platform.
3. Respect the visitor's time: what she builds should be clear in seconds, with details one click deeper.
4. Samar approves every change; edits are reviewed one at a time.
