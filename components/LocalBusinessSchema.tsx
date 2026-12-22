export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    name: "SoyKalma Project",
    description:
      "Sesiones presenciales de respiración consciente, estiramiento suave y yoga terapéutico (Vinyasa, Restaurativo, Hatha y Yoga para Corredores) frente al mar en el área de Coronado, Panamá.",
    url: "https://soykalmaproject.com",
    telephone: "+50762765391",
    areaServed: {
      "@type": "Place",
      name: "Playa Coronado, Panamá Oeste, Panamá",
    },
    founder: {
      "@type": "Person",
      name: "Edimar",
      sameAs: "https://instagram.com",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "06:30",
      closes: "07:30",
    },
    priceRange: "$$",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
