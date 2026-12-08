export const languages = {
  en: 'English',
  pl: 'Polski',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'site.title': 'KK Projects — Web designer & developer',
    'site.description':
      'Independent web designer and developer crafting modern, functional websites.',
    'nav.aria': 'Main navigation',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'nav.blog': 'Blog',
    'nav.cta': "Let's work together",
    'lang.aria': 'Language',
    'hero.role': 'Web designer & developer',
    'hero.status': 'Available for new projects',
    'hero.title': 'I design and build websites that help businesses grow.',
    'hero.lead':
      'Independent designer and developer crafting modern, functional and visually refined websites for brands that care about the details.',
    'hero.work': 'View my work',
    'hero.contact': 'Get in touch.',
    'projects.label': 'Selected work',
    'projects.title': 'Recent projects.',
    'projects.lead':
      "A few websites I've designed and developed for studios, brands and startups.",
    'about.label': 'About',
    'about.title': 'About me.',
    'about.p1':
      'I\'m a graduate of Białystok University of Technology with a degree in Computer Science. I combine a solid engineering background with an eye for design, so the websites I build are both technically sound and pleasant to use.',
    'about.p2':
      'I work independently and keep things simple: I listen to what you need, plan the solution together with you and deliver clean, fast and responsive websites. You get a single point of contact and clear communication from the first call to launch.',
    'about.stat1.value': '2+',
    'about.stat1.label': 'Years of experience',
    'about.stat2.value': '5+',
    'about.stat2.label': 'Projects delivered',
    'about.stat3.value': '100%',
    'about.stat3.label': 'Happy clients',
    'about.follow': 'Find me on',
    'services.label': 'What I do',
    'services.title': 'Services.',
    'services.lead': 'A short description of what you offer and who it is for.',
    'contact.label': 'Contact',
    'contact.title': "Let's talk.",
    'contact.lead':
      'Have a project in mind? Fill in the form or write to me directly.',
    'contact.email': 'kk.projectsbp@gmail.com',
    'contact.name': 'Name',
    'contact.mail': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send message',
    'contact.sending': 'Sending…',
    'contact.success': 'Thanks! Your message has been sent.',
    'contact.error': 'Sending failed. Please try again or email me directly.',
    'footer.rights': 'All rights reserved.',
    'footer.top': 'Back to top',
  },
  pl: {
    'site.title': 'KK Projects — Projektant i developer stron www',
    'site.description':
      'Niezależny projektant i developer tworzący nowoczesne, funkcjonalne strony internetowe.',
    'nav.aria': 'Nawigacja główna',
    'nav.home': 'Start',
    'nav.about': 'O mnie',
    'nav.projects': 'Projekty',
    'nav.services': 'Usługi',
    'nav.contact': 'Kontakt',
    'nav.blog': 'Blog',
    'nav.cta': 'Współpracujmy',
    'lang.aria': 'Język',
    'hero.role': 'Projektant i developer stron www',
    'hero.status': 'Dostępny na nowe projekty',
    'hero.title': 'Projektuję i buduję strony, które pomagają firmom rosnąć.',
    'hero.lead':
      'Niezależny projektant i developer tworzący nowoczesne, funkcjonalne i dopracowane wizualnie strony dla marek, którym zależy na szczegółach.',
    'hero.work': 'Zobacz moje prace',
    'hero.contact': 'Skontaktuj się.',
    'projects.label': 'Wybrane prace',
    'projects.title': 'Ostatnie projekty.',
    'projects.lead':
      'Kilka stron, które zaprojektowałem i zbudowałem dla studiów, marek i startupów.',
    'about.label': 'O mnie',
    'about.title': 'O mnie.',
    'about.p1':
      'Jestem absolwentem Politechniki Białostockiej na kierunku informatyka. Łączę solidne podstawy inżynierskie z wyczuciem estetyki, dzięki czemu strony, które tworzę, są nie tylko poprawne technicznie, ale też wygodne w użyciu.',
    'about.p2':
      'Pracuję samodzielnie i stawiam na prostotę: słucham, czego potrzebujesz, razem planujemy rozwiązanie i dostarczam czyste, szybkie i responsywne strony. Masz jednego rozmówcę i jasną komunikację od pierwszej rozmowy aż do wdrożenia.',
    'about.stat1.value': '2+',
    'about.stat1.label': 'Lat doświadczenia',
    'about.stat2.value': '5+',
    'about.stat2.label': 'Zrealizowanych projektów',
    'about.stat3.value': '100%',
    'about.stat3.label': 'Zadowolonych klientów',
    'about.follow': 'Znajdziesz mnie na',
    'services.label': 'Czym się zajmuję',
    'services.title': 'Usługi.',
    'services.lead': 'Krótki opis tego, co oferujesz i dla kogo.',
    'contact.label': 'Kontakt',
    'contact.title': 'Porozmawiajmy.',
    'contact.lead':
      'Masz pomysł na projekt? Wypełnij formularz lub napisz do mnie bezpośrednio.',
    'contact.email': 'kk.projectsbp@gmail.com',
    'contact.name': 'Imię',
    'contact.mail': 'E-mail',
    'contact.message': 'Wiadomość',
    'contact.send': 'Wyślij wiadomość',
    'contact.sending': 'Wysyłanie…',
    'contact.success': 'Dzięki! Wiadomość została wysłana.',
    'contact.error': 'Nie udało się wysłać. Spróbuj ponownie lub napisz maila.',
    'footer.rights': 'Wszelkie prawa zastrzeżone.',
    'footer.top': 'Wróć na górę',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)[typeof defaultLang];
