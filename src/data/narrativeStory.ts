import type { NarrativeImageKey } from '@assets/images/index';
import type { Locale } from '@i18n/config';

export interface NarrativePhoto {
  id: string;
  imageKey: NarrativeImageKey;
  chapterLabel: Record<Locale, string>;
  location: Record<Locale, string>;
  caption: Record<Locale, string>;
  alt: Record<Locale, string>;
  objectPosition: 'top' | 'center';
}

export interface NarrativeStoryContent {
  routeStops: Record<Locale, string[]>;
  chapter1: {
    roman: string;
    title: Record<Locale, string>;
    route: Record<Locale, string>;
    p1: Record<Locale, string>;
    p2: Record<Locale, string>;
    p3: Record<Locale, string>;
    p4: Record<Locale, string>;
    pullQuote: Record<Locale, string>;
  };
  chapter2: {
    roman: string;
    title: Record<Locale, string>;
    route: Record<Locale, string>;
    boardingStamp: string;
    p5: Record<Locale, string>;
    p6: Record<Locale, string>;
  };
  chapter3: {
    roman: string;
    title: Record<Locale, string>;
    route: Record<Locale, string>;
    p7: Record<Locale, string>;
    p8: Record<Locale, string>;
    closingQuote: Record<Locale, string>;
  };
  photos: {
    busRide: NarrativePhoto;
    caribbeanSea: NarrativePhoto;
    bogotaToMiami: NarrativePhoto;
    southBeachWaves: NarrativePhoto;
    orlandoPark: NarrativePhoto;
    disneyCastle: NarrativePhoto;
  };
}

export const NARRATIVE_STORY: NarrativeStoryContent = {
  routeStops: {
    en: ['Colombian Andes', 'Caribbean Coast', 'Bogotá', 'Miami & South Beach', 'Orlando & Tampa'],
    es: ['Andes Colombianos', 'Costa Caribe', 'Bogotá', 'Miami y South Beach', 'Orlando y Tampa'],
    fr: ['Andes Colombiennes', 'Côte Caraïbe', 'Bogotá', 'Miami et South Beach', 'Orlando et Tampa'],
    it: ['Ande Colombiane', 'Costa Caraibica', 'Bogotá', 'Miami e South Beach', 'Orlando e Tampa'],
  },
  chapter1: {
    roman: 'I',
    title: {
      en: 'From the Andes to the Caribbean',
      es: 'De los Andes al Mar Caribe',
      fr: 'Des Andes à la Mer des Caraïbes',
      it: 'Dalle Ande al Mar dei Caraibi',
    },
    route: {
      en: 'Colombian Andes → Santa Marta · Barranquilla · Cartagena',
      es: 'Andes Colombianos → Santa Marta · Barranquilla · Cartagena',
      fr: 'Andes Colombiennes → Santa Marta · Barranquilla · Carthagène',
      it: 'Ande Colombiane → Santa Marta · Barranquilla · Cartagena',
    },
    p1: {
      en: 'Growing up in the Colombian Andes, I was familiar with mountains, plains, rivers, and crops. The idea of the sea was completely foreign to me.',
      es: 'Al crecer en los Andes colombianos, estaba familiarizado con montañas, llanuras, ríos y cultivos. La idea del mar me resultaba completamente ajena.',
      fr: "En grandissant dans les Andes colombiennes, j'étais familier des montagnes, des plaines, des rivières et des cultures. L'idée de la mer m'était totalement étrangère.",
      it: "Crescendo nelle Ande colombiane, conoscevo bene montagne, pianure, fiumi e coltivazioni. L'idea del mare mi era del tutto estranea.",
    },
    p2: {
      en: 'During our senior year of high school, our teachers organized a trip to Santa Marta, Barranquilla, and Cartagena, three of the most visited cities on Colombia’s Caribbean coast. For months, my classmates and I made and sold tamales and organized other fundraisers to cover the cost of the trip.',
      es: 'Durante nuestro último año de bachillerato, nuestros profesores organizaron un viaje a Santa Marta, Barranquilla y Cartagena, tres de las ciudades más visitadas de la costa Caribe de Colombia. Durante meses, mis compañeros y yo hicimos y vendimos tamales y organizamos otras actividades para recaudar fondos y cubrir el costo del viaje.',
      fr: "Durant notre dernière année de lycée, nos professeurs ont organisé un voyage à Santa Marta, Barranquilla et Carthagène, trois des villes les plus visitées de la côte caraïbe colombienne. Pendant des mois, mes camarades et moi avons préparé et vendu des tamales et organisé d'autres collectes de fonds pour couvrir le coût du voyage.",
      it: "Durante l'ultimo anno di liceo, i nostri insegnanti organizzarono un viaggio a Santa Marta, Barranquilla e Cartagena, tre delle città più visitate della costa caraibica della Colombia. Per mesi, io e i miei compagni preparammo e vendemmo tamales e organizzammo altre raccolte fondi per coprire le spese del viaggio.",
    },
    p3: {
      en: 'I still remember seeing a thin line on the horizon from the bus. As we got closer and closer to the coast, the line widened. That was my first glimpse of the sea. I will always remember the warmth of the sand under my feet and the splash of the waves against them.',
      es: 'Todavía recuerdo ver una fina línea en el horizonte desde el autobús. A medida que nos acercábamos cada vez más a la costa, la línea se iba ensanchando. Ese fue mi primer vistazo al mar. Siempre recordaré la calidez de la arena bajo mis pies y el golpe de las olas contra ellos.',
      fr: "Je me souviens encore d'avoir aperçu une fine ligne à l'horizon depuis le bus. À mesure que nous nous rapprochions de la côte, cette ligne s'élargissait. Ce fut mon premier aperçu de la mer. Je me souviendrai toujours de la chaleur du sable sous mes pieds et de l'éclaboussure des vagues.",
      it: "Ricordo ancora di aver visto una linea sottile all'orizzonte dall'autobus. Man mano che ci avvicinavamo alla costa, quella linea si allargava. Fu il mio primo sguardo sul mare. Ricorderò per sempre il calore della sabbia sotto i piedi e lo spruzzo delle onde.",
    },
    p4: {
      en: 'Our trip also included a visit to the doctor. Many of us had stomach trouble for days, and I learned to pay closer attention to whether the water I drank had been purified. Even so, it was a wonderful experience. That trip to the Colombian coast was the beginning of my life as a traveler.',
      es: 'Nuestro viaje también incluyó una visita al médico. Muchos de nosotros tuvimos malestar estomacal durante días, y aprendí a prestar más atención a si el agua que bebía había sido purificada. Aun así, fue una experiencia maravillosa. Ese viaje a la costa colombiana fue el comienzo de mi vida como viajero.',
      fr: "Notre voyage a aussi inclus une visite chez le médecin. Beaucoup d'entre nous ont eu des maux d'estomac pendant plusieurs jours, et j'ai appris à faire plus attention à la purification de l'eau que je buvais. Malgré tout, ce fut une expérience merveilleuse. Ce voyage sur la côte colombienne a marqué le début de ma vie de voyageur.",
      it: "Il nostro viaggio incluse anche una visita dal medico. Molti di noi ebbero disturbi di stomaco per giorni, e imparai a prestare maggiore attenzione al fatto che l'acqua fosse purificata. Nonostante ciò, fu un'esperienza meravigliosa. Quel viaggio sulla costa colombiana fu l'inizio della mia vita da viaggiatore.",
    },
    pullQuote: {
      en: 'That trip to the Colombian coast was the beginning of my life as a traveler.',
      es: 'Ese viaje a la costa colombiana fue el comienzo de mi vida como viajero.',
      fr: 'Ce voyage sur la côte colombienne a marqué le début de ma vie de voyageur.',
      it: "Quel viaggio sulla costa colombiana fu l'inizio della mia vita da viaggiatore.",
    },
  },
  chapter2: {
    roman: 'II',
    title: {
      en: 'Bogotá to Miami: Hearing a Language Live',
      es: 'De Bogotá a Miami: Escuchar un Idioma en Vivo',
      fr: 'De Bogotá à Miami : Entendre une Langue Vivante',
      it: 'Da Bogotá a Miami: Ascoltare una Lingua Viva',
    },
    route: {
      en: 'Centro Colombo-Americano, Bogotá → Miami International Airport',
      es: 'Centro Colombo-Americano, Bogotá → Aeropuerto Internacional de Miami',
      fr: 'Centro Colombo-Americano, Bogotá → Aéroport International de Miami',
      it: 'Centro Colombo-Americano, Bogotá → Aeroporto Internazionale di Miami',
    },
    boardingStamp: 'BOG → MIA · 3h 30m',
    p5: {
      en: 'When I obtained my teaching position at the Centro Colombo-Americano in Bogotá, my financial life changed completely. I went from doing what I could to make ends meet to being able to splurge on a few luxuries. A year later, and after having endured my mother’s demise, I decided that a trip abroad would lift my spirits. The United States was my first choice. I wanted to hear the language I taught as it was spoken by people who had grown up speaking it.',
      es: 'Cuando obtuve mi puesto docente en el Centro Colombo-Americano en Bogotá, mi vida financiera cambió por completo. Pasé de hacer lo posible para llegar a fin de mes a poder permitirme algunos gustos. Un año después, y tras haber atravesado el fallecimiento de mi madre, decidí que un viaje al extranjero me levantaría el ánimo. Estados Unidos fue mi primera opción. Quería escuchar el idioma que enseñaba tal como lo hablaban las personas que habían crecido hablándolo.',
      fr: "Lorsque j'ai obtenu mon poste d'enseignant au Centro Colombo-Americano à Bogotá, ma situation financière a complètement changé. Je suis passé de joindre difficilement les deux bouts à pouvoir m'offrir quelques petits plaisirs. Un an plus tard, après avoir traversé le décès de ma mère, j'ai décidé qu'un voyage à l'étranger me remonterait le moral. Les États-Unis étaient mon premier choix. Je voulais entendre la langue que j'enseignais parlée par ceux qui avaient grandi avec elle.",
      it: "Quando ottenni il mio incarico di insegnamento al Centro Colombo-Americano di Bogotá, la mia vita finanziaria cambiò completamente. Passai dal fare il possibile per arrivare a fine mese al potermi concedere qualche piccolo lusso. Un anno dopo, e dopo aver affrontato la scomparsa di mia madre, decisi che un viaggio all'estero mi avrebbe sollevato lo spirito. Gli Stati Uniti furono la mia prima scelta. Volevo ascoltare la lingua che insegnavo così come veniva parlata da chi era cresciuto parlandola.",
    },
    p6: {
      en: 'After a rather complicated application process, I was granted a tourist visa and joined several of my colleagues on a trip organized by the person in charge of the English for Children Program. As you can see in the photograph, I was delighted to be on that plane from Bogotá to Miami. Three and a half hours seemed an eternity to me. I was that eager to see what the United States was like.',
      es: 'Tras un proceso de solicitud bastante complicado, me concedieron la visa de turista y me uní a varios colegas en un viaje organizado por la persona a cargo del Programa de Inglés para Niños. Como pueden ver en la fotografía, estaba encantado de estar en ese avión de Bogotá a Miami. Tres horas y media me parecieron una eternidad. Así de ansioso estaba por ver cómo era Estados Unidos.',
      fr: "Après une procédure de demande assez complexe, j'ai obtenu un visa touristique et j'ai rejoint plusieurs de mes collègues pour un voyage organisé par la responsable du programme d'anglais pour enfants. Comme vous pouvez le voir sur la photographie, j'étais ravi d'être dans cet avion entre Bogotá et Miami. Trois heures et demie m'ont semblé une éternité, tant j'avais hâte de découvrir les États-Unis.",
      it: "Dopo una procedura di richiesta piuttosto complessa, ottenni un visto turistico e mi unii a diversi colleghi in un viaggio organizzato dalla responsabile del programma di inglese per bambini. Come potete vedere nella fotografia, ero felicissimo di essere su quell'aereo da Bogotá a Miami. Tre ore e mezza mi sembrarono un'eternità, tanto ero impaziente di vedere com'erano gli Stati Uniti.",
    },
  },
  chapter3: {
    roman: 'III',
    title: {
      en: 'Florida: A Journey into the Future',
      es: 'Florida: Un Viaje hacia el Futuro',
      fr: 'La Floride : Un Voyage vers le Futur',
      it: 'Florida: Un Viaggio nel Futuro',
    },
    route: {
      en: 'Miami · South Beach → Orlando & Tampa, Florida',
      es: 'Miami · South Beach → Orlando y Tampa, Florida',
      fr: 'Miami · South Beach → Orlando et Tampa, Floride',
      it: 'Miami · South Beach → Orlando e Tampa, Florida',
    },
    p7: {
      en: 'And it did not disappoint me. The ride from Miami International Airport to South Beach felt like a journey into the future. If you have ever been to that part of Florida, you can imagine what it was like for me to arrive from the chaos of Bogotá and see those enormous highways, that beautiful blue sea, and cruise ships of such a scale. To my eyes, everything was big, organized, and, above all, clean.',
      es: 'Y no me decepcionó. El trayecto desde el Aeropuerto Internacional de Miami hasta South Beach se sintió como un viaje al futuro. Si alguna vez han estado en esa parte de Florida, pueden imaginar lo que fue para mí llegar desde el caos de Bogotá y ver esas enormes autopistas, ese hermoso mar azul y cruceros de semejante magnitud. A mis ojos, todo era grande, organizado y, sobre todo, limpio.',
      fr: "Et je n'ai pas été déçu. Le trajet de l'aéroport international de Miami à South Beach ressemblait à un voyage dans le futur. Si vous êtes déjà allé dans cette région de Floride, vous pouvez imaginer ce que cela a représenté pour moi d'arriver du chaos de Bogotá et de découvrir ces immenses autoroutes, cette magnifique mer bleue et des navires de croisière d'une telle ampleur. À mes yeux, tout était grand, organisé et, par-dessus tout, propre.",
      it: "E non mi deluse affatto. Il tragitto dall'Aeroporto Internazionale di Miami a South Beach sembrò un viaggio nel futuro. Se siete mai stati in quella parte della Florida, potete immaginare cosa significò per me arrivare dal caos di Bogotá e vedere quelle enormi autostrade, quel bellissimo mare blu e navi da crociera di tali dimensioni. Ai miei occhi, tutto era grande, organizzato e, soprattutto, pulito.",
    },
    p8: {
      en: 'I enjoyed every minute of the trip, from my time by the ocean to my visits to the amusement parks in Orlando and Tampa. What a magnificent trip it was.',
      es: 'Disfruté cada minuto del viaje, desde mi tiempo junto al océano hasta mis visitas a los parques de atracciones en Orlando y Tampa. Qué viaje tan magnífico fue.',
      fr: "J'ai savouré chaque minute du voyage, de mes moments au bord de l'océan à mes visites dans les parcs d'attractions d'Orlando et de Tampa. Quel magnifique voyage ce fut.",
      it: "Mi godei ogni singolo minuto del viaggio, dal tempo trascorso in riva all'oceano alle visite ai parchi divertimenti di Orlando e Tampa. Che viaggio magnifico fu.",
    },
    closingQuote: {
      en: 'What a magnificent trip it was.',
      es: 'Qué viaje tan magnífico fue.',
      fr: 'Quel magnifique voyage ce fut.',
      it: 'Che viaggio magnifico fu.',
    },
  },
  photos: {
    busRide: {
      id: 'bus-ride',
      imageKey: 'trip-1',
      chapterLabel: {
        en: 'Chapter I · On the Road',
        es: 'Capítulo I · En el Camino',
        fr: 'Chapitre I · Sur la Route',
        it: 'Capitolo I · In Viaggio',
      },
      location: {
        en: 'En route to Colombia’s Caribbean Coast',
        es: 'Camino a la Costa Caribe de Colombia',
        fr: 'En route vers la côte caraïbe colombienne',
        it: 'In viaggio verso la costa caraibica colombiana',
      },
      caption: {
        en: 'Resting aboard the overnight bus with high school classmates on the long journey from the Andes to the Caribbean coast.',
        es: 'Descansando en el autobús nocturno junto a mis compañeros de bachillerato en el largo trayecto de los Andes a la costa Caribe.',
        fr: 'Un moment de repos dans le bus de nuit avec mes camarades de lycée en route des Andes vers la côte caraïbe.',
        it: "Riposando sull'autobus notturno con i compagni di liceo nel lungo viaggio dalle Ande alla costa caraibica.",
      },
      alt: {
        en: 'Young Eulises and classmates sleeping on the bus seats during their senior high school trip to the Caribbean coast',
        es: 'El joven Eulises y sus compañeros durmiendo en el autobús durante el viaje de último año a la costa Caribe',
        fr: 'Le jeune Eulises et ses camarades endormis dans le bus lors du voyage scolaire vers la côte caraïbe',
        it: "Il giovane Eulises e i compagni addormentati sull'autobus durante la gita scolastica verso la costa caraibica",
      },
      objectPosition: 'center',
    },
    caribbeanSea: {
      id: 'caribbean-sea',
      imageKey: 'trip-2',
      chapterLabel: {
        en: 'Chapter I · First Glimpse of the Sea',
        es: 'Capítulo I · Primer Encuentro con el Mar',
        fr: 'Chapitre I · Premier Regard sur la Mer',
        it: 'Capitolo I · Primo Incontro con il Mare',
      },
      location: {
        en: 'Santa Marta · Barranquilla · Cartagena',
        es: 'Santa Marta · Barranquilla · Cartagena',
        fr: 'Santa Marta · Barranquilla · Carthagène',
        it: 'Santa Marta · Barranquilla · Cartagena',
      },
      caption: {
        en: 'Celebrating in the warm Caribbean waves with the senior class after months of selling tamales and fundraising together.',
        es: 'Celebrando entre las cálidas olas del Caribe con toda la promoción tras meses vendiendo tamales y recaudando fondos juntos.',
        fr: 'Célébration dans les vagues chaudes des Caraïbes avec toute la classe après des mois de collectes de fonds.',
        it: 'Festeggiando tra le calde onde dei Caraibi con tutta la classe dopo mesi di raccolta fondi insieme.',
      },
      alt: {
        en: 'Dr. Avellaneda and his high school senior classmates splashing joyfully in the Caribbean sea with a boat behind them',
        es: 'El Dr. Avellaneda y sus compañeros de bachillerato celebrando en el mar Caribe con una lancha al fondo',
        fr: 'Le Dr Avellaneda et ses camarades de lycée jouant dans la mer des Caraïbes avec un bateau derrière eux',
        it: 'Il Dr. Avellaneda e i compagni di liceo tra le onde del Mar dei Caraibi con una barca sullo sfondo',
      },
      objectPosition: 'center',
    },
    bogotaToMiami: {
      id: 'bogota-to-miami',
      imageKey: 'flight',
      chapterLabel: {
        en: 'Chapter II · BOG → MIA',
        es: 'Capítulo II · BOG → MIA',
        fr: 'Chapitre II · BOG → MIA',
        it: 'Capitolo II · BOG → MIA',
      },
      location: {
        en: 'Aboard the Flight from Bogotá to Miami',
        es: 'A bordo del vuelo de Bogotá a Miami',
        fr: 'À bord du vol Bogotá – Miami',
        it: 'A bordo del volo da Bogotá a Miami',
      },
      caption: {
        en: '“As you can see in the photograph, I was delighted to be on that plane from Bogotá to Miami. Three and a half hours seemed an eternity to me.”',
        es: '«Como pueden ver en la fotografía, estaba encantado de estar en ese avión de Bogotá a Miami. Tres horas y media me parecieron una eternidad.»',
        fr: "« Comme vous pouvez le voir sur la photographie, j'étais ravi d'être dans cet avion entre Bogotá et Miami. Trois heures et demie m'ont semblé une éternité. »",
        it: "«Come potete vedere nella fotografia, ero felicissimo di essere su quell'aereo da Bogotá a Miami. Tre ore e mezza mi sembrarono un'eternità.»",
      },
      alt: {
        en: 'Dr. Avellaneda smiling warmly from his airplane seat on his first flight from Bogotá to Miami',
        es: 'El Dr. Avellaneda sonriendo desde su asiento de avión en su primer vuelo de Bogotá a Miami',
        fr: 'Le Dr Avellaneda souriant à bord de son premier vol entre Bogotá et Miami',
        it: 'Il Dr. Avellaneda sorridente a bordo del suo primo volo da Bogotá a Miami',
      },
      objectPosition: 'center',
    },
    southBeachWaves: {
      id: 'south-beach-waves',
      imageKey: 'trip-3',
      chapterLabel: {
        en: 'Chapter III · South Beach',
        es: 'Capítulo III · South Beach',
        fr: 'Chapitre III · South Beach',
        it: 'Capitolo III · South Beach',
      },
      location: {
        en: 'Miami & South Beach, Florida',
        es: 'Miami y South Beach, Florida',
        fr: 'Miami et South Beach, Floride',
        it: 'Miami e South Beach, Florida',
      },
      caption: {
        en: 'Stepping into the bright blue Atlantic surf along Florida’s coast—a sunlit contrast after the bustle of Bogotá.',
        es: 'Sumergido en el intenso mar azul de la costa de Florida, un luminoso contraste tras el ajetreo de Bogotá.',
        fr: "Dans les vagues bleues de l'Atlantique en Floride — un contraste lumineux après l'effervescence de Bogotá.",
        it: "Immerso nelle onde azzurre dell'Atlantico in Florida: un luminoso contrasto dopo il ritmo frenetico di Bogotá.",
      },
      alt: {
        en: 'Dr. Avellaneda in the crashing blue ocean waves under a bright sky in Florida',
        es: 'El Dr. Avellaneda entre las olas azules del océano bajo un cielo radiante en Florida',
        fr: "Le Dr Avellaneda dans les vagues bleues de l'océan sous un ciel lumineux en Floride",
        it: "Il Dr. Avellaneda tra le onde azzurre dell'oceano sotto un cielo luminoso in Florida",
      },
      objectPosition: 'center',
    },
    orlandoPark: {
      id: 'orlando-park',
      imageKey: 'trip-4',
      chapterLabel: {
        en: 'Chapter III · Orlando & Tampa',
        es: 'Capítulo III · Orlando y Tampa',
        fr: 'Chapitre III · Orlando et Tampa',
        it: 'Capitolo III · Orlando e Tampa',
      },
      location: {
        en: 'Orlando Theme Parks, Florida',
        es: 'Parques de Atracciones de Orlando, Florida',
        fr: "Parcs d'attractions d'Orlando, Floride",
        it: 'Parchi Divertimenti di Orlando, Florida',
      },
      caption: {
        en: 'Sharing laughter and pure wonder during the visit to Florida’s amusement parks with colleagues and young travelers.',
        es: 'Compartiendo risas y asombro durante la visita a los parques de atracciones de Florida.',
        fr: "Partageant rires et émerveillement lors de la visite des parcs d'attractions de Floride.",
        it: 'Condividendo sorrisi e meraviglia durante la visita ai parchi divertimenti della Florida.',
      },
      alt: {
        en: 'Dr. Avellaneda smiling in a teal cap beside a Disney character and children at a theme park in Orlando',
        es: 'El Dr. Avellaneda sonriendo con gorra verde junto a un personaje y niños en un parque temático de Orlando',
        fr: "Le Dr Avellaneda souriant en casquette verte aux côtés d'un personnage et d'enfants dans un parc d'Orlando",
        it: 'Il Dr. Avellaneda sorridente con un cappellino verde accanto a un personaggio e bambini in un parco di Orlando',
      },
      objectPosition: 'top',
    },
    disneyCastle: {
      id: 'disney-castle',
      imageKey: 'trip-5',
      chapterLabel: {
        en: 'Chapter III · A Magnificent Trip',
        es: 'Capítulo III · Un Viaje Magnífico',
        fr: 'Chapitre III · Un Magnifique Voyage',
        it: 'Capitolo III · Un Viaggio Magnifico',
      },
      location: {
        en: 'Magic Kingdom · Orlando, Florida',
        es: 'Magic Kingdom · Orlando, Florida',
        fr: 'Magic Kingdom · Orlando, Floride',
        it: 'Magic Kingdom · Orlando, Florida',
      },
      caption: {
        en: 'Golden-hour memory in front of Cinderella’s Castle—closing an unforgettable first journey to the United States.',
        es: 'Recuerdo al atardecer frente al Castillo de Cenicienta, cerrando un primer viaje inolvidable a los Estados Unidos.',
        fr: "Souvenir au coucher du soleil devant le château de Cendrillon, clôturant un premier voyage inoubliable aux États-Unis.",
        it: 'Ricordo al tramonto davanti al Castello di Cenerentola, a chiusura di un primo indimenticabile viaggio negli Stati Uniti.',
      },
      alt: {
        en: 'Dr. Avellaneda seated on a low wall with Cinderella Castle rising behind him at dusk in Orlando, Florida',
        es: 'El Dr. Avellaneda sentado en un muro bajo con el Castillo de Cenicienta detrás al atardecer en Orlando, Florida',
        fr: 'Le Dr Avellaneda assis sur un muret devant le château de Cendrillon au crépuscule à Orlando, Floride',
        it: 'Il Dr. Avellaneda seduto su un muretto con il Castello di Cenerentola alle spalle al tramonto a Orlando, Florida',
      },
      objectPosition: 'top',
    },
  },
};
