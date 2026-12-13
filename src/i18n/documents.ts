// The author's documents (/author/documents/; the user, 2026-12-12): the specialist diploma of Lviv Polytechnic,
// the school years' awards in radio electronics and informatics, the music school - the originals' photos
// (src/assets/documents/<pic>.jpg: straightened, the diploma's series and numbers hidden) and their text: the
// Ukrainian page gives the documents' own words (the Russian ones translated), the others a translation.
import type { Locale } from "./config";

export interface AuthorDoc {
  // the photos, the main one first (src/assets/documents/<pic>.jpg)
  pics: string[];
  title: string;
  issuer: string;
  date: string;
  // the document's text - its own words or the translation
  text: string[];
}

export interface DocsPage {
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  note: string;
  textLabel: string;
  groups: { title: string; intro?: string; docs: AuthorDoc[] }[];
  // the author page's block
  card: { title: string; text: string; link: string };
}

const EN: DocsPage = {
  title: "Education and awards",
  description: "Anatolii Semochko's specialist diploma of Lviv Polytechnic (systems engineer, 1996) and his school awards in radio electronics and informatics - the original documents and their translation.",
  eyebrow: "The author of Nexus Edge",
  lead: "The systems engineer's diploma of Lviv Polytechnic - and the school years' awards it started with: the radio electronics competitions and the informatics olympiad. The photos of the originals and their text.",
  note: "The translations are the author's, not certified. The diploma's series and numbers are hidden. Nesterov is today's Zhovkva in the Lviv region.",
  textLabel: "Translation",
  groups: [
    {
      title: "Specialist diploma",
      docs: [
        {
          pics: ["diploma", "diploma-supplement"],
          title: "Specialist diploma - systems engineer",
          issuer: "State University \"Lviv Polytechnic\"",
          date: "29 June 1996",
          text: [
            "Ukraine. Specialist diploma. Diploma [the series and number hidden].",
            "Anatolii Bohdanovych Semochko graduated from the State University \"Lviv Polytechnic\" in the speciality \"Computer and Intelligent Systems and Networks\". By the decision of the State Examination Commission of 6 June 1996, A. B. Semochko was awarded the specialist qualification of systems engineer. Lviv, 29 June 1996.",
            "The supplement to the specialist diploma (not valid without the diploma) certifies that Anatolii Bohdanovych Semochko entered the Lviv Polytechnic Institute in 1991 and in 1996 completed the full course of the State University \"Lviv Polytechnic\" in the speciality 7.091501 \"Computer and Intelligent Systems and Networks\".",
          ],
        },
      ],
    },
    {
      title: "Radio electronics and informatics, 1990 - 1991",
      intro: "The school years: the district and regional competitions in radio electronics - theory and building radio devices against the clock - and the regional olympiad in informatics.",
      docs: [
        {
          pics: ["radio-1991-diploma"],
          title: "Diploma of the second degree - the regional radio electronics contest",
          issuer: "DOSAAF and the Radio Engineering Faculty of the Lviv Polytechnic Institute",
          date: "Lviv, 1991",
          text: [
            "Diploma of the second degree. Awarded to Anatolii Semochko, a pupil of Nesterov secondary school No. 1, who took the second place in the regional contest of schoolchildren's radio electronic creativity in the rapid assembly of radio devices.",
            "Dean of the Radio Engineering Faculty of the Lviv Polytechnic Institute I. N. Prudius. Lviv, 1991.",
          ],
        },
        {
          pics: ["radio-1991-gramota"],
          title: "Certificate of merit - first in the district, second in the region",
          issuer: "Education department of the Nesterov district executive committee",
          date: "24 March 1991",
          text: [
            "Certificate of merit. The education department of the Nesterov district executive committee awards Anatolii Semochko, a pupil of the 11th form of Nesterov secondary school No. 1, for the first place in the district and the second place in the regional competitions in radio electronics, 24 March 1991.",
            "Head of the department V. F. Soloviov.",
          ],
        },
        {
          pics: ["radio-1990-theory"],
          title: "Certificate of honour - first in the theory round",
          issuer: "Organizing committee of the regional contest of schoolchildren's radio electronic creativity",
          date: "Lviv, 1990",
          text: [
            "Certificate of honour. The organizing committee of the regional contest of schoolchildren's radio electronic creativity awards this certificate to Anatolii Semochko, a pupil of the 10th form of Nesterov secondary school No. 1, for the first place in the theory round.",
            "Dean of the Radio Engineering Faculty M. D. Matviikiv, secretary B. Y. Levchuk. Lviv, 1990.",
          ],
        },
        {
          pics: ["radio-1990-diploma"],
          title: "Diploma - first in the district and the region",
          issuer: "Education department of the Nesterov district executive committee",
          date: "21 May 1990",
          text: [
            "Diploma. The education department of the Nesterov district executive committee awards Anatolii Semochko, a pupil of the 10th form of Nesterov secondary school No. 1, for the first place in the district and regional competitions in radio electronics. 21 May 1990.",
            "Head of the department V. F. Soloviov.",
          ],
        },
        {
          pics: ["informatics-1990"],
          title: "Diploma - the regional olympiad in informatics",
          issuer: "Organizing committee of the 4th regional olympiad in informatics",
          date: "Lviv, 11.II.1990",
          text: [
            "Diploma. Awarded to Anatolii Semochko, a pupil of the 10th form of Nesterov secondary school No. 1, for taking part in the 4th regional olympiad in informatics of the Lviv region's schoolchildren.",
            "Chair of the organizing committee M. N. Bartish. Lviv, 11.II.1990.",
          ],
        },
      ],
    },
    {
      title: "Music",
      docs: [
        {
          pics: ["music-school", "music-school-grades"],
          title: "Children's music school certificate - guitar",
          issuer: "Nesterov children's music school",
          date: "27 May 1988",
          text: [
            "Certificate No. 528 issued to Anatolii Bohdanovych Semochko certifying that he entered the Nesterov children's music school in 1983 and in 1988 completed the full course of the school in the speciality guitar. 27 May 1988.",
            "The record of achievement: the special instrument - 5 (excellent), solfeggio - 4 (good), music literature - 4 (good), the additional instrument - 4 (good).",
          ],
        },
      ],
    },
  ],
  card: { title: "Documents", text: "The specialist diploma of Lviv Polytechnic and the school awards in radio electronics and informatics - the originals and their translation.", link: "Education and awards" },
};

const UK: DocsPage = {
  title: "Освіта й нагороди",
  description: "Диплом спеціаліста «Львівської політехніки» Анатолія Семочка (інженер-системотехнік, 1996) і шкільні нагороди з радіоелектроніки та інформатики - оригінали документів і їхній текст.",
  eyebrow: "Автор Nexus Edge",
  lead: "Диплом інженера-системотехніка «Львівської політехніки» - і нагороди шкільних років, з яких усе почалося: змагання з радіоелектроніки та олімпіада з інформатики. Фото оригіналів і їхній текст.",
  note: "Текст документів - як в оригіналі; російськомовні частини перекладено. Серію й номер диплома приховано. Нестеров - нині Жовква Львівської області.",
  textLabel: "Текст документа",
  groups: [
    {
      title: "Диплом спеціаліста",
      docs: [
        {
          pics: ["diploma", "diploma-supplement"],
          title: "Диплом спеціаліста - інженер-системотехнік",
          issuer: "Державний університет «Львівська політехніка»",
          date: "29 червня 1996",
          text: [
            "Україна. Диплом спеціаліста. Диплом [серію й номер приховано].",
            "Семочко Анатолій Богданович закінчив Державний університет «Львівська політехніка» за спеціальністю «Комп'ютерні та інтелектуальні системи та мережі». Рішенням державної екзаменаційної комісії від 6 червня 1996 р. Семочку А. Б. присвоєно кваліфікацію спеціаліста інженера-системотехніка. Львів, 29 червня 1996 р.",
            "Додаток до диплома спеціаліста (без диплома не дійсний) засвідчує, що Семочко Анатолій Богданович у 1991 році вступив до Львівського політехнічного інституту і в 1996 році закінчив повний курс Державного університету «Львівська політехніка» за спеціальністю 7.091501 «Комп'ютерні та інтелектуальні системи та мережі».",
          ],
        },
      ],
    },
    {
      title: "Радіоелектроніка й інформатика, 1990 - 1991",
      intro: "Шкільні роки: районні й обласні змагання з радіоелектроніки - теорія і швидкісне складання радіоконструкцій - та обласна олімпіада з інформатики.",
      docs: [
        {
          pics: ["radio-1991-diploma"],
          title: "Диплом другого ступеня - обласний конкурс з радіоелектронної творчості",
          issuer: "ДТСААФ і радіотехнічний факультет Львівського політехнічного інституту",
          date: "Львів, 1991",
          text: [
            "Диплом другого ступеня. Нагороджується учень Нестеровської СШ № 1 Семочко Анатолій, який зайняв друге місце на обласному конкурсі школярів з радіоелектронної творчості у швидкісному складанні радіоконструкцій.",
            "Декан ТРФ Львівського політехнічного інституту Прудіус І. Н. Львів, 1991 р.",
          ],
        },
        {
          pics: ["radio-1991-gramota"],
          title: "Грамота - перше місце в районі, друге в області",
          issuer: "Відділ народної освіти Нестеровського райвиконкому",
          date: "24 березня 1991",
          text: [
            "Грамота. Відділ народної освіти Нестеровського райвиконкому нагороджує учня 11 класу Нестеровської СШ № 1 Семочка Анатолія за зайняте I місце в районних і друге місце в обласних змаганнях з радіоелектроніки, 24 березня 1991 р.",
            "Завідувач В. Ф. Соловйов.",
          ],
        },
        {
          pics: ["radio-1990-theory"],
          title: "Почесна грамота - перше місце в теоретичному заліку",
          issuer: "Оргкомітет обласного конкурсу з радіоелектронної творчості школярів",
          date: "Львів, 1990",
          text: [
            "Почесна грамота. Оргкомітет обласного конкурсу з радіоелектронної творчості школярів нагороджує цією грамотою учня 10 кл. Нестеровської СШ № 1 Семочка Анатолія за зайняте перше місце в теоретичному заліку.",
            "Декан РТФ Матвійків М. Д., секретар Левчук Б. Й. Львів, 1990 р.",
          ],
        },
        {
          pics: ["radio-1990-diploma"],
          title: "Диплом - перше місце в районі й області",
          issuer: "Відділ народної освіти Нестеровського райвиконкому",
          date: "21 травня 1990",
          text: [
            "Диплом. Відділ народної освіти Нестеровського райвиконкому нагороджує Семочка Анатолія, учня 10 кл. Нестеровської СШ № 1, за зайняте перше місце на районних і обласних змаганнях з радіоелектроніки. 21 травня 1990 року.",
            "Завідувач В. Ф. Соловйов.",
          ],
        },
        {
          pics: ["informatics-1990"],
          title: "Диплом - обласна олімпіада з інформатики",
          issuer: "Оргкомітет IV обласної олімпіади з інформатики",
          date: "Львів, 11.II.1990",
          text: [
            "Диплом. Нагороджується учень 10 класу Нестерівської середньої школи № 1 Семочко Анатолій за участь у IV обласній олімпіаді з інформатики школярів Львівщини.",
            "Голова оргкомітету М. Н. Бартіш. Львів, 11.II.1990 р.",
          ],
        },
      ],
    },
    {
      title: "Музика",
      docs: [
        {
          pics: ["music-school", "music-school-grades"],
          title: "Свідоцтво дитячої музичної школи - гітара",
          issuer: "Нестеровська дитяча музична школа",
          date: "27 травня 1988",
          text: [
            "Свідоцтво № 528 видане Семочку Анатолію Богдановичу про те, що він у 1983 році вступив до дитячої Нестеровської музичної школи і в 1988 році закінчив повний курс названої школи з фаху гітара. 27 травня 1988 р.",
            "Відомість про успішність: спеціальний інструмент - 5 (відмінно), сольфеджіо - 4 (добре), музична література - 4 (добре), додатковий інструмент - 4 (добре).",
          ],
        },
      ],
    },
  ],
  card: { title: "Документи", text: "Диплом спеціаліста «Львівської політехніки» і шкільні нагороди з радіоелектроніки та інформатики - оригінали і їхній текст.", link: "Освіта й нагороди" },
};

const DE: DocsPage = {
  title: "Ausbildung und Auszeichnungen",
  description: "Das Spezialistendiplom der Polytechnik Lwiw von Anatolii Semochko (Systemingenieur, 1996) und seine Schulauszeichnungen in Radioelektronik und Informatik - die Originale und ihre Übersetzung.",
  eyebrow: "Der Autor von Nexus Edge",
  lead: "Das Diplom als Systemingenieur der Polytechnik Lwiw - und die Auszeichnungen der Schuljahre, mit denen alles begann: die Wettbewerbe in Radioelektronik und die Informatik-Olympiade. Fotos der Originale und ihr Text.",
  note: "Die Übersetzungen stammen vom Autor und sind nicht beglaubigt. Serie und Nummern des Diploms sind verdeckt. Nesterow ist das heutige Schowkwa im Gebiet Lwiw.",
  textLabel: "Übersetzung",
  groups: [
    {
      title: "Spezialistendiplom",
      docs: [
        {
          pics: ["diploma", "diploma-supplement"],
          title: "Spezialistendiplom - Systemingenieur",
          issuer: "Staatliche Universität „Polytechnik Lwiw“",
          date: "29. Juni 1996",
          text: [
            "Ukraine. Spezialistendiplom. Diplom [Serie und Nummer verdeckt].",
            "Anatolii Bohdanowytsch Semochko hat die Staatliche Universität „Polytechnik Lwiw“ in der Fachrichtung „Computer- und intelligente Systeme und Netze“ abgeschlossen. Durch Beschluss der Staatlichen Prüfungskommission vom 6. Juni 1996 wurde A. B. Semochko die Spezialistenqualifikation Systemingenieur verliehen. Lwiw, 29. Juni 1996.",
            "Die Anlage zum Spezialistendiplom (ohne das Diplom ungültig) bescheinigt, dass Anatolii Bohdanowytsch Semochko 1991 in das Polytechnische Institut Lwiw eingetreten ist und 1996 den vollen Studiengang der Staatlichen Universität „Polytechnik Lwiw“ in der Fachrichtung 7.091501 „Computer- und intelligente Systeme und Netze“ abgeschlossen hat.",
          ],
        },
      ],
    },
    {
      title: "Radioelektronik und Informatik, 1990 - 1991",
      intro: "Die Schuljahre: die Kreis- und Gebietswettbewerbe in Radioelektronik - Theorie und der Bau von Funkgeräten auf Zeit - und die Gebietsolympiade in Informatik.",
      docs: [
        {
          pics: ["radio-1991-diploma"],
          title: "Diplom zweiten Grades - der Gebietswettbewerb in Radioelektronik",
          issuer: "DOSAAF und die Fakultät für Funktechnik des Polytechnischen Instituts Lwiw",
          date: "Lwiw, 1991",
          text: [
            "Diplom zweiten Grades. Ausgezeichnet wird Anatolii Semochko, Schüler der Mittelschule Nr. 1 in Nesterow, der den zweiten Platz im Gebietswettbewerb des radioelektronischen Schaffens von Schülern im Schnellbau von Funkgeräten belegt hat.",
            "Dekan der Fakultät für Funktechnik des Polytechnischen Instituts Lwiw I. N. Prudius. Lwiw, 1991.",
          ],
        },
        {
          pics: ["radio-1991-gramota"],
          title: "Urkunde - Erster im Kreis, Zweiter im Gebiet",
          issuer: "Abteilung für Volksbildung des Kreisexekutivkomitees Nesterow",
          date: "24. März 1991",
          text: [
            "Urkunde. Die Abteilung für Volksbildung des Kreisexekutivkomitees Nesterow zeichnet Anatolii Semochko, Schüler der 11. Klasse der Mittelschule Nr. 1 in Nesterow, für den ersten Platz im Kreis- und den zweiten Platz im Gebietswettbewerb in Radioelektronik aus, 24. März 1991.",
            "Abteilungsleiter W. F. Solowjow.",
          ],
        },
        {
          pics: ["radio-1990-theory"],
          title: "Ehrenurkunde - Erster in der Theorie",
          issuer: "Organisationskomitee des Gebietswettbewerbs des radioelektronischen Schaffens von Schülern",
          date: "Lwiw, 1990",
          text: [
            "Ehrenurkunde. Das Organisationskomitee des Gebietswettbewerbs des radioelektronischen Schaffens von Schülern verleiht diese Urkunde Anatolii Semochko, Schüler der 10. Klasse der Mittelschule Nr. 1 in Nesterow, für den ersten Platz in der Theorie.",
            "Dekan der Fakultät für Funktechnik M. D. Matwijkiw, Sekretär B. J. Lewtschuk. Lwiw, 1990.",
          ],
        },
        {
          pics: ["radio-1990-diploma"],
          title: "Diplom - Erster im Kreis und im Gebiet",
          issuer: "Abteilung für Volksbildung des Kreisexekutivkomitees Nesterow",
          date: "21. Mai 1990",
          text: [
            "Diplom. Die Abteilung für Volksbildung des Kreisexekutivkomitees Nesterow zeichnet Anatolii Semochko, Schüler der 10. Klasse der Mittelschule Nr. 1 in Nesterow, für den ersten Platz in den Kreis- und Gebietswettbewerben in Radioelektronik aus. 21. Mai 1990.",
            "Abteilungsleiter W. F. Solowjow.",
          ],
        },
        {
          pics: ["informatics-1990"],
          title: "Diplom - die Gebietsolympiade in Informatik",
          issuer: "Organisationskomitee der IV. Gebietsolympiade in Informatik",
          date: "Lwiw, 11.II.1990",
          text: [
            "Diplom. Ausgezeichnet wird Anatolii Semochko, Schüler der 10. Klasse der Mittelschule Nr. 1 in Nesterow, für die Teilnahme an der IV. Gebietsolympiade in Informatik der Schüler des Gebiets Lwiw.",
            "Vorsitzender des Organisationskomitees M. N. Bartisch. Lwiw, 11.II.1990.",
          ],
        },
      ],
    },
    {
      title: "Musik",
      docs: [
        {
          pics: ["music-school", "music-school-grades"],
          title: "Zeugnis der Kindermusikschule - Gitarre",
          issuer: "Kindermusikschule Nesterow",
          date: "27. Mai 1988",
          text: [
            "Zeugnis Nr. 528, ausgestellt für Anatolii Bohdanowytsch Semochko, darüber, dass er 1983 in die Kindermusikschule Nesterow eingetreten ist und 1988 den vollen Lehrgang dieser Schule im Fach Gitarre abgeschlossen hat. 27. Mai 1988.",
            "Leistungsnachweis: Hauptinstrument - 5 (sehr gut), Solfège - 4 (gut), Musikliteratur - 4 (gut), Nebeninstrument - 4 (gut).",
          ],
        },
      ],
    },
  ],
  card: { title: "Dokumente", text: "Das Spezialistendiplom der Polytechnik Lwiw und die Schulauszeichnungen in Radioelektronik und Informatik - die Originale und ihre Übersetzung.", link: "Ausbildung und Auszeichnungen" },
};

const ES: DocsPage = {
  title: "Formación y premios",
  description: "El diploma de especialista de la Politécnica de Leópolis de Anatolii Semochko (ingeniero de sistemas, 1996) y sus premios escolares en radioelectrónica e informática: los originales y su traducción.",
  eyebrow: "El autor de Nexus Edge",
  lead: "El diploma de ingeniero de sistemas de la Politécnica de Leópolis y los premios de los años escolares con los que todo empezó: los concursos de radioelectrónica y la olimpiada de informática. Las fotos de los originales y su texto.",
  note: "Las traducciones son del autor, no juradas. La serie y los números del diploma están ocultos. Nésterov es la actual Zhovkva, en la región de Leópolis.",
  textLabel: "Traducción",
  groups: [
    {
      title: "Diploma de especialista",
      docs: [
        {
          pics: ["diploma", "diploma-supplement"],
          title: "Diploma de especialista: ingeniero de sistemas",
          issuer: "Universidad Estatal «Politécnica de Leópolis»",
          date: "29 de junio de 1996",
          text: [
            "Ucrania. Diploma de especialista. Diploma [serie y número ocultos].",
            "Anatolii Bohdanovych Semochko se graduó en la Universidad Estatal «Politécnica de Leópolis» en la especialidad «Sistemas y redes informáticos e inteligentes». Por decisión de la Comisión Estatal de Exámenes del 6 de junio de 1996, se le otorgó a A. B. Semochko la cualificación de especialista de ingeniero de sistemas. Leópolis, 29 de junio de 1996.",
            "El suplemento al diploma de especialista (no válido sin el diploma) certifica que Anatolii Bohdanovych Semochko ingresó en el Instituto Politécnico de Leópolis en 1991 y en 1996 completó el curso completo de la Universidad Estatal «Politécnica de Leópolis» en la especialidad 7.091501 «Sistemas y redes informáticos e inteligentes».",
          ],
        },
      ],
    },
    {
      title: "Radioelectrónica e informática, 1990 - 1991",
      intro: "Los años escolares: los concursos de distrito y de región en radioelectrónica, la teoría y el montaje de aparatos de radio contra reloj, y la olimpiada regional de informática.",
      docs: [
        {
          pics: ["radio-1991-diploma"],
          title: "Diploma de segundo grado: el concurso regional de radioelectrónica",
          issuer: "DOSAAF y la Facultad de Radiotecnia del Instituto Politécnico de Leópolis",
          date: "Leópolis, 1991",
          text: [
            "Diploma de segundo grado. Se otorga a Anatolii Semochko, alumno de la escuela secundaria n.º 1 de Nésterov, que obtuvo el segundo puesto en el concurso regional de creatividad radioelectrónica escolar en el montaje rápido de aparatos de radio.",
            "Decano de la Facultad de Radiotecnia del Instituto Politécnico de Leópolis I. N. Prudius. Leópolis, 1991.",
          ],
        },
        {
          pics: ["radio-1991-gramota"],
          title: "Diploma de honor: primero en el distrito, segundo en la región",
          issuer: "Departamento de educación del comité ejecutivo del distrito de Nésterov",
          date: "24 de marzo de 1991",
          text: [
            "Diploma de honor. El departamento de educación del comité ejecutivo del distrito de Nésterov premia a Anatolii Semochko, alumno de 11.º curso de la escuela secundaria n.º 1 de Nésterov, por el primer puesto en los concursos de distrito y el segundo en los regionales de radioelectrónica, 24 de marzo de 1991.",
            "Jefe del departamento V. F. Soloviov.",
          ],
        },
        {
          pics: ["radio-1990-theory"],
          title: "Diploma de honor: primero en la prueba teórica",
          issuer: "Comité organizador del concurso regional de creatividad radioelectrónica escolar",
          date: "Leópolis, 1990",
          text: [
            "Diploma de honor. El comité organizador del concurso regional de creatividad radioelectrónica escolar otorga este diploma a Anatolii Semochko, alumno de 10.º curso de la escuela secundaria n.º 1 de Nésterov, por el primer puesto en la prueba teórica.",
            "Decano de la Facultad de Radiotecnia M. D. Matviikiv, secretario B. Y. Levchuk. Leópolis, 1990.",
          ],
        },
        {
          pics: ["radio-1990-diploma"],
          title: "Diploma: primero en el distrito y en la región",
          issuer: "Departamento de educación del comité ejecutivo del distrito de Nésterov",
          date: "21 de mayo de 1990",
          text: [
            "Diploma. El departamento de educación del comité ejecutivo del distrito de Nésterov premia a Anatolii Semochko, alumno de 10.º curso de la escuela secundaria n.º 1 de Nésterov, por el primer puesto en los concursos de distrito y regionales de radioelectrónica. 21 de mayo de 1990.",
            "Jefe del departamento V. F. Soloviov.",
          ],
        },
        {
          pics: ["informatics-1990"],
          title: "Diploma: la olimpiada regional de informática",
          issuer: "Comité organizador de la IV olimpiada regional de informática",
          date: "Leópolis, 11.II.1990",
          text: [
            "Diploma. Se otorga a Anatolii Semochko, alumno de 10.º curso de la escuela secundaria n.º 1 de Nésterov, por su participación en la IV olimpiada regional de informática de los escolares de la región de Leópolis.",
            "Presidente del comité organizador M. N. Bartish. Leópolis, 11.II.1990.",
          ],
        },
      ],
    },
    {
      title: "Música",
      docs: [
        {
          pics: ["music-school", "music-school-grades"],
          title: "Certificado de la escuela infantil de música: guitarra",
          issuer: "Escuela infantil de música de Nésterov",
          date: "27 de mayo de 1988",
          text: [
            "Certificado n.º 528 expedido a Anatolii Bohdanovych Semochko que acredita que en 1983 ingresó en la escuela infantil de música de Nésterov y en 1988 completó el curso completo de la escuela en la especialidad de guitarra. 27 de mayo de 1988.",
            "Calificaciones: instrumento principal - 5 (sobresaliente), solfeo - 4 (notable), literatura musical - 4 (notable), instrumento complementario - 4 (notable).",
          ],
        },
      ],
    },
  ],
  card: { title: "Documentos", text: "El diploma de especialista de la Politécnica de Leópolis y los premios escolares en radioelectrónica e informática: los originales y su traducción.", link: "Formación y premios" },
};

const BY_LOCALE: Partial<Record<Locale, DocsPage>> = { en: EN, uk: UK, de: DE, es: ES };

export const authorDocs = (locale: Locale): DocsPage => BY_LOCALE[locale] ?? EN;
