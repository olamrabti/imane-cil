export const clinic = {
  name: "Centre Imane Lamrabti",
  fullName: "Centre Imane Lamrabti de kinésithérapie et physiothérapie",
  practitioner: "Imane Lamrabti",
  phone: { e164: "+212608125249", display: "06 08 12 52 49" },
  whatsappNumber: "212608125249",
  address: {
    street: "N° 1121, Lotissement Moulay Ali Cherif, Bloc 14",
    city: "Errachidia",
    postalCode: "52003",
    country: "MA",
  },
  geo: { lat: 31.9381791, lng: -4.4496743 },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Centre+Imane+Lamrabti+Errachidia",
  rating: { value: 4.9, count: 19 },
  languages: ["Français", "Arabe"],
  timeZone: "Africa/Casablanca",
  socials: {
    instagram: "https://www.instagram.com/imane_lamrabti/",
    facebook: "https://www.facebook.com/people/ptimane-lamrabti/61575942232660/",
  },
} as const;

export const mission =
  "Notre mission est d’accompagner chaque patient vers une meilleure santé et une meilleure qualité de vie grâce à une prise en charge personnalisée, des soins de kinésithérapie adaptés et des équipements modernes. Nous nous engageons à soulager la douleur, restaurer la mobilité et favoriser le retour à l’autonomie, dans un environnement professionnel, humain et bienveillant.";

export const navigation = [
  { href: "#mission", label: "Le centre" },
  { href: "#soins", label: "Nos soins" },
  { href: "#cabinet", label: "Le cabinet" },
  { href: "#avis", label: "Avis" },
  { href: "#questions", label: "Questions" },
] as const;

export const equipment = [
  "Électrothérapie",
  "Ultrasons thérapeutiques",
  "Thermothérapie",
  "Pressothérapie",
  "Matériel de rééducation et d’exercice",
] as const;

export const steps = [
  {
    title: "Prise de rendez-vous",
    text: "Par téléphone ou WhatsApp. Pensez à votre ordonnance et à vos examens récents.",
  },
  {
    title: "Bilan initial",
    text: "Échange sur vos douleurs, vos antécédents et vos objectifs, puis examen clinique.",
  },
  {
    title: "Séances adaptées",
    text: "Un programme de soins construit pour vous et ajusté à chaque séance selon vos progrès.",
  },
  {
    title: "Autonomie",
    text: "Des exercices et des conseils pour entretenir les résultats au quotidien.",
  },
] as const;

export const reviews = [
  {
    author: "Zehra Zahira",
    date: "Août 2026",
    text: "Merci pour votre patience, votre compétence et votre grand professionnalisme. Vous avez fait toute la différence durant cette période. Votre calme et votre présence rassurante ont beaucoup compté pour moi.",
  },
  {
    author: "Fatimazahra El",
    date: "Décembre 2025",
    text: "La meilleure dans ce domaine, une personne professionnelle, sérieuse, sympa et en plus un service impeccable. Je la conseille vivement.",
  },
  {
    author: "Mourad Ben Drioue",
    date: "Décembre 2025",
    text: "Centre très professionnel, soins efficaces et équipe attentive. Je recommande vivement.",
  },
] as const;

export const faq = [
  {
    question: "Ai-je besoin d’une ordonnance ?",
    answer:
      "Une prescription médicale est recommandée pour la kinésithérapie, notamment pour une prise en charge par votre assurance. Pour un premier conseil, n’hésitez pas à nous appeler.",
  },
  {
    question: "Que dois-je apporter à la première séance ?",
    answer:
      "Votre ordonnance, vos examens récents (radiographie, IRM, compte rendu opératoire) et une tenue confortable qui permet de bouger librement.",
  },
  {
    question: "Combien de temps dure une séance ?",
    answer:
      "La durée dépend du soin et de votre programme. Elle vous est précisée lors du bilan initial, qui demande souvent un peu plus de temps.",
  },
  {
    question: "La rééducation périnéale se fait-elle en toute discrétion ?",
    answer:
      "Oui. L’accompagnement se fait de manière discrète et professionnelle, dans le respect de votre intimité, avec des explications claires à chaque étape.",
  },
  {
    question: "Le centre est-il accessible en fauteuil roulant ?",
    answer:
      "Oui, l’entrée du centre est accessible aux personnes en fauteuil roulant.",
  },
  {
    question: "Dans quelles langues sont assurés les soins ?",
    answer: "Les échanges se font en français et en arabe.",
  },
] as const;
