export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ibrahim Mohamed Elrobaa",
    jobTitle: "Full Stack Developer",
    url: "https://ibrahim-elrobaa.dev",
    email: "ibrahimmohamedelrobaa@gmail.com",
    telephone: "+201030493346",
    address: { "@type": "PostalAddress", addressLocality: "Zagazig", addressCountry: "EG" },
    alumniOf: { "@type": "EducationalOrganization", name: "Zagazig University" },
    sameAs: ["https://github.com/Ibrahim-mohamed9", "https://www.linkedin.com/in/ibrahim-alrobaa"],
    knowsAbout: ["JavaScript", "React", "Node.js", "C++", "Full Stack Development", "Web Development", "MySQL", "MongoDB"],
    description: "Full Stack Developer building modern web applications with React, Node.js, and clean design. Open to freelance projects.",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
