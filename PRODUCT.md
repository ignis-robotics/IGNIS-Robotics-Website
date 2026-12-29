# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: sponsors and prospective sponsors. A company giving officer or a local
engineering manager, on a desktop during work hours, deciding whether this team is
credible enough to fund and who to email.

Secondary: Milpitas High School students and their parents, usually on a phone,
checking whether joining requires experience. Also engineers considering mentoring,
and other FRC teams looking for contact or event information.

## Product Purpose

Give Team 12034 a credible public face and a working sponsorship pipeline. Success is
a sponsor who reads the prospectus, understands the $21,300 budget, and emails the
team.

## Positioning

A student-founded team that hands beginners real hardware in their first semester:
around 60% of members arrive with no robotics or STEM background, and fall training
exists to close that gap. Most FRC sites sell the robot. This one sells the fact that
students with no experience end up running the machine.

## Operating Context

The FRC season sets the site's calendar: fall training on Onshape, shop safety, motor
and gearbox selection, sensors, and WPILib Java; kickoff in early January; six weeks
of build; regionals in March. The robotics program sits inside Milpitas High School.

Donations run through The Hack Foundation (Hack Club), EIN 81-2908499, a 501(c)(3).
Sponsorship tiers are quote-driven and flexible rather than fixed products, so the
tier table is a starting point for a conversation, not a checkout.

The prospectus page is printed and handed to sponsors, so print output is a shipping
surface, not an afterthought.

## Capabilities and Constraints

Routes: home, about, sponsors, prospectus, contact, 404. React with Vite, hash
routing, deployed to GitHub Pages through the workflow in `.github/workflows`. No
backend, no CMS, no forms of its own — the student sign-up is a Google Form and all
contact is mailto.

Constraints: every factual figure (budget lines, tier ranges, EIN, address, sponsor
tier assignments) comes from the team and must not be invented or restated
differently. The 83% / 51% / 63% FIRST alumni figures are carried from the previous
prospectus with no cited source; do not add an attribution that has not been
confirmed, and ask the team for one.

## Brand Commitments

Name: IGNIS Robotics, FRC Team 12034. Wordmark set as text, not an image.

The mark is the white line-art crest (hex frame, flame, chevrons) on the team's
electric blue, `#0025FF`, sampled from the icon asset. The footer must state the
Hack Club fiscal sponsorship.

Sponsor logos are third-party assets and are used unmodified and in their own colour.

## Evidence on Hand

- `public/images/team-tab.png` — the icon lockup: white crest on `#0025FF`.
- `public/images/team logo.png` — the crest alone, white line art on transparency.
- `public/images/end-effector.webp` — CAD render of a robot end effector, on pure black.
- `public/images/shop-cad.jpg` — a student working in Onshape on a laptop.
- `public/images/what-is-frc.jpg` — an FRC match, photographed from the field level.
- Sponsor logos for Apple, NASA, Argosy Foundation, Google, PG&E, Protocase, and Team
  3256 WarriorBorgs.
- Real budget, tier, and contact details in `src/App.jsx`.

Absences that future work must not fabricate: team member names, robot results,
competition placements, testimonials, press coverage, and a sourced version of the
FIRST alumni statistics.

## Product Principles

1. Specifics over adjectives. A dollar figure, a weight limit, or a subsystem name
   beats any claim about excellence.
2. The barrier is the story. Say plainly that most members started with no experience.
3. Sponsors are the primary reader; students are the reason. Serve both, but do not
   bury the money path.
4. Everything shown as fact must come from the team. Mark gaps as open, not filled.
5. The prospectus is a document. It has to work as paper.

## Accessibility & Inclusion

Standard web expectations: visible keyboard focus, a skip link, labelled landmarks,
alt text on every image, and AA contrast for all text. Motion is limited to entrance
transitions and is disabled under `prefers-reduced-motion`.
