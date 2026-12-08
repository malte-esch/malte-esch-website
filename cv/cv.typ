#import "@preview/neat-cv:1.2.0": (
  contact-info, cv, cv-thin-side, cv-with-side, email-link, entry, item-pills,
  item-with-level, publications, reference, social-links, thin-label,
  thin-metrics,
)

#set text(lang: "en")

#show: cv.with(
  author: (
    firstname: "Malte",
    lastname: "Esch",
    email: "malte.esch@sap.com",
    address: [Scheffelstraße 7\ 68259 Mannheim, Germany],
    phone: "+49 162 7504561",
    position: ("STAR Student", "SAP"),
    website: "https://malte-esch.de",
    linkedin: "malte-esch",
    github: "malte-esch",
  ),
  profile-picture: image("avatar.jpg"),
  accent-color: rgb("#4682b4"),
  header-color: rgb("#35414d"),
)

#cv-with-side[
  = Contact
  #contact-info()

  = Personal
  Nationality: German

  Date of birth: 15.08.2007

  #social-links()

  = Languages
  #item-with-level("German", 5, subtitle: "Native")
  #item-with-level("English", 4, subtitle: "C1 Level")
  #item-with-level("French", 1, subtitle: "A1 Level")

  = Coding Languages
  #item-with-level("Java", 4, subtitle: "University")
  #item-with-level("TypeScript", 3, subtitle: "Work Experience")
  #item-with-level("JavaScript", 3, subtitle: "Work Experience")
  #item-with-level("Rust", 2, subtitle: "Personal Projects")
  #item-with-level("ABAP", 1.5, subtitle: "Work Experience")
][
  = Education

  #entry(
    title: "B.Sc. Business Information Systems - Software Engineering",
    date: "2025 - 2028",
    institution: "DHBW Mannheim",
    location: "Mannheim, Germany",
    [Current GPA: 1.8 (German scale: 1.0 best - 4.0 passing)],
  )

  #entry(
    title: "Abitur",
    date: "2017 - 2025",
    institution: "Heinrich-Böll-Gymnasium Troisdorf",
    location: "Troisdorf, Germany",
    [GPA: 2.0 (German scale: 1.0 best - 4.0 passing)],
  )

  = Work Experience

  #entry(
    title: "STAR Student - Business Information Systems",
    date: "2025 - present",
    institution: "SAP",
    location: "Walldorf, Germany",
    [Dual-study program combining academic coursework with hands-on enterprise software development across various SAP departments.]
  )

  #entry(
    title: "STAR Rotation: Custom Field Extensibility (SAP BTP / Steampunk)",
    date: "Aug - Nov 2026",
    institution: "SAP",
    location: "Walldorf, Germany",
  )[
    - Designed and built a PoC enabling dynamic field control for custom extension fields in ABAP Steampunk
    - Gained hands-on experience with ABAP RAP, Core Data Services (CDS), and enterprise backend extensibility
  ]

  #entry(
    title: "STAR Rotation: S/4HANA Cloud Foundation — Central Application Services",
    date: "Jan - May 2026",
    institution: "SAP",
    location: "Walldorf, Germany",
  )[
    - Developed backend services and extensibility features for project CAPricorn using SAP CAP (Node.js & Java)
    - Built a CLI tool to automate departmental workflows and optimize daily developer productivity
  ]

  = Volunteering and Activities

  #entry(
    title: "Cohort Speaker",
    date: "2025 - present",
    institution: "DHBW Mannheim",
    location: "Mannheim, Germany",
  )[]

  #entry(
    title: "Member of the Sustainability Ref",
    date: "2026 - present",
    institution: "StuV DHBW Mannheim",
    location: "Mannheim, Germany",
  )[]

  #entry(
    title: "Table Tennis Coach",
    date: "2023 - 2025",
    institution: "TTC Troisdorf 1969 e.V.",
    location: "Troisdorf, Germany",
  )[]

  #entry(
    title: "Youth Camp Leader & Co-Organizer",
    date: "2023 - 2025",
    institution: "KLJB Bergheim-Müllekoven",
    location: "Troisdorf, Germany",
  )[]

  = Projects

  #entry(
    title: "AI Agent with GraphRAG for Scientific Papers",
    date: "Aug 2026",
  )[
    - Co-developed an AI Agent with 3 fellow students to query and analyze a large corpus of scientific papers
    - Utilized SAP AI Core and deployed on SAP BTP using SAP HANA HDI Containers
  ]

  #entry(
    title: "Worktime Tracker - 'Zentime'",
    date: "Jan 2026",
  )[
    - Developed a cross-platform mobile app for iOS and Android using Flutter for simple worktime tracking
  ]

]