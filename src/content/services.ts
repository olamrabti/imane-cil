import type { StaticImageData } from "next/image";

import accouchement from "@/assets/services/accouchement.jpg";
import cupping from "@/assets/services/cupping.jpg";
import drainageManuel from "@/assets/services/drainage-manuel.jpg";
import dryNeedling from "@/assets/services/dry-needling.jpg";
import kinesitherapie from "@/assets/services/kinesitherapie.jpg";
import perineale from "@/assets/services/perineale.jpg";
import physiotherapie from "@/assets/services/physiotherapie.jpg";
import pressotherapie from "@/assets/services/pressotherapie.jpg";

export type Service = {
  id: string;
  name: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
};

export const services: readonly Service[] = [
  {
    id: "kinesitherapie",
    name: "Kinésithérapie",
    description:
      "Au cœur de notre approche, la kinésithérapie restaure, maintient et améliore les capacités fonctionnelles du corps par des techniques manuelles, des exercices thérapeutiques et un accompagnement personnalisé. Nous prenons en charge les douleurs musculo-squelettiques, les suites post-opératoires, les troubles neurologiques et les pathologies chroniques, avec un suivi adapté à chaque patient.",
    image: kinesitherapie,
    imageAlt: "Exercice de rééducation du bras avec un haltère",
  },
  {
    id: "physiotherapie",
    name: "Physiothérapie",
    description:
      "Un service de physiothérapie moderne, avec des appareils et des technologies thérapeutiques adaptés à vos besoins : électrothérapie, ultrasons, thermothérapie et d’autres technologies selon les indications de chaque patient. Associées à des soins personnalisés, elles soulagent la douleur, favorisent la récupération fonctionnelle et améliorent la mobilité.",
    image: physiotherapie,
    imageAlt: "Électrodes d’électrothérapie posées sur le dos d’une patiente",
  },
  {
    id: "cupping",
    name: "Cupping thérapie",
    description:
      "Technique ancestrale qui consiste à appliquer des ventouses sur certaines zones du corps pour stimuler la circulation sanguine et énergétique. Elle est particulièrement efficace pour soulager les tensions musculaires, réduire le stress et améliorer le bien-être général.",
    image: cupping,
    imageAlt: "Ventouses de cupping thérapie posées sur le dos",
  },
  {
    id: "dry-needling",
    name: "Dry needling",
    description:
      "Technique avancée pour traiter les douleurs musculaires et les points de tension (trigger points). Grâce à des aiguilles fines, elle relâche les muscles contractés, diminue la douleur et restaure une meilleure mobilité.",
    image: dryNeedling,
    imageAlt: "Séance de dry needling avec des aiguilles fines",
  },
  {
    id: "accouchement",
    name: "Préparation à l’accouchement",
    description:
      "Nous accompagnons les futures mamans tout au long de la grossesse pour améliorer la respiration, la gestion de la douleur, la mobilité et la confiance, afin de vivre l’accouchement de manière plus sereine et active.",
    image: accouchement,
    imageAlt: "Future maman faisant des exercices sur un ballon",
  },
  {
    id: "perineale",
    name: "Rééducation périnéale",
    description:
      "Essentielle après un accouchement, elle sert aussi à prévenir et traiter les troubles pelviens (fuites urinaires, descente d’organes…). Un accompagnement discret, professionnel et personnalisé pour renforcer le périnée et améliorer la qualité de vie.",
    image: perineale,
    imageAlt: "Modèle anatomique du bassin utilisé pour expliquer la rééducation périnéale",
  },
  {
    id: "drainage-manuel",
    name: "Drainage lymphatique manuel",
    description:
      "Technique douce et spécifique qui stimule la circulation de la lymphe. Elle réduit les œdèmes, améliore la circulation et favorise l’élimination des toxines, tout en procurant une sensation de légèreté et de bien-être.",
    image: drainageManuel,
    imageAlt: "Mains de la thérapeute pratiquant un drainage lymphatique sur le dos",
  },
  {
    id: "pressotherapie",
    name: "Drainage par pressothérapie",
    description:
      "Drainage mécanique par bottes à pression contrôlée. Idéal pour améliorer la circulation veineuse et lymphatique, réduire la sensation de jambes lourdes et compléter efficacement le drainage manuel.",
    image: pressotherapie,
    imageAlt: "Bottes de pressothérapie installées sur les jambes d’une patiente",
  },
];
