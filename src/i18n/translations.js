export const translations = {
  uk: {
    brand: 'BreathHolding',
    nav: {
      home: 'Тренажер',
      description: 'Опис методики',
      about: 'Про проєкт',
      contacts: 'Контакти',
    },
    trainer: {
      title: 'Дихальний тренажер',
      subtitle: 'Слідкуй за рухом м’ячика вздовж сторін трикутника',
      levelLabel: 'Рівень',
      inhalePrefix: 'ВД',
      ready: 'Готові почати',
      paused: 'Пауза',
      completedTitle: 'Рівень завершено!',
      completedText: 'Чудова робота! Можна повторити рівень або перейти до наступного.',
      nextLevel: 'Наступний рівень',
      repeatLevel: 'Повторити рівень',
      start: 'Старт',
      resume: 'Продовжити',
      pause: 'Пауза',
      reset: 'Скинути',
      prevRow: 'Попереднє коло',
      nextRow: 'Наступне коло',
      soundOn: 'Звук увімк.',
      soundOff: 'Звук вимк.',
      lap: 'Коло',
      of: 'з',
      elapsed: 'Минуло',
      total: 'Всього',
      secShort: 'с',
      minShort: 'хв',
      spaceHint: 'Підказка: клавіша Пробіл запускає або ставить вправу на паузу',
      safetyLink: 'Правила безпечної практики',
      phases: {
        inhale: 'Вдих',
        hold: 'Закрита затримка',
        exhale: 'Видих + Пуста затримка',
      },
      phasesShort: {
        inhale: 'ВД',
        hold: 'ЗЗ',
        exhale: 'В+ПЗ',
      },
      tableTitle: 'Програма рівня',
      tableHint: 'Натисни на будь-який рядок, щоб почати з нього',
      columns: {
        step: '#',
        inhale: 'ВД',
        hold: 'ЗЗ',
        exhale: 'В+ПЗ',
      },
    },
    descriptionPage: {
      title: 'Кумбхака — Опис методики',
      introParagraphs: [
        'Кумбхака (санскр. कुम्भक, буквально «глечик» або «посудина») — це затримка дихання в пранаямі (йогічних дихальних практиках). Назва походить від образу глечика, який утримує в собі воду чи повітря — так само практика утримує прану (життєву енергію) всередині.',
        'У класичних текстах кумбхаку вважають ключовим елементом пранаями — саме їй приписують стабілізацію уваги й «заспокоєння» коливань розуму.',
      ],
      pranayamaHeading: 'Пранаяма',
      posture: {
        title: 'I. Поза',
        tibetan: [
          'ཟབ་མོ་སྦྱོར་བ་བཞི་ལྡན་གྱིས། བུམ་ཅན་དབང་དུ་བྱེད་པའི་ཐབས།',
          'ལུས་གནད་རྣམ་སྣང་ཆོས་བདུན་ལྡན། ལག་གཡས་པུས་གོང་གཡོན་དང་གཡས།',
          'སྙིང་ཁར་བཏུད་དེ་སེ་གོལ་གཏོག',
        ],
        text: 'Метод оволодіння кумбхакою за допомогою чотирьох глибоких застосувань. Сидячи в позі Вайрочани із сімома особливостями [семиточковість], торкніться правою рукою лівого коліна, потім — правого коліна, потім — грудей, потім клацніть пальцями.',
        imageAlt: 'Поза для практики пранаями та кумбхаки',
      },
      concentration: {
        title: 'II. Зосередження',
        paragraphs: [
          'Метод зосередження полягає в уважному слідуванні за потоком дихання.',
          'У цій вправі потрібно зберігати присутність, не відволікаючись, і зосередити увагу на чотирьох фазах пранаями: вдиху, затримці на вдиху («закритій затримці»), видиху та затримці на видиху («порожній затримці»).',
        ],
      },
      breathingMethod: {
        title: 'III. Метод дихання',
        tibetan: [
          'རླུང་གནད་བཞི་ཕྱག་སྲེབ་པ་སྟེ། བཞི་ཕྱག་འདུག་སྐྱིལ་འཕེན་སྟོང་ནས།',
          'རྫོགས་འདུག་དྲུག་སྐྱིལ་འཕེན་སྟོང་རྫོགས། བཞི་རྫོགས་གཉིས་སུ་སྐྱིལ་བ་སོགས།',
          'སྐྱིལ་བ་འཕེན་སྟོང་ཉིས་ལྡབ་བར། རླུང་སྦྱོར་སྐྱིལ་བསྐྱེད་འཕེན་སྟོང་མཉམ།',
        ],
        text: 'Метод дихання (базується) на циклах із чотирьох (рахунків): починаючи з чотирьох рахунків відповідно для вдиху, затримки на вдиху та видиху разом із затримкою на видиху, (ви переходите до) циклу з (чотирьох рахунків) для вдиху, шести рахунків для затримки на вдиху та циклу (із чотирьох рахунків) для видиху й затримки на видиху. Далі вдих, як і раніше, виконується протягом одного циклу, тоді як затримка на вдиху збільшується до двох циклів тощо. Тобто доки вона не стане вдвічі довшою за видих і затримку на видиху, затримка на вдиху щоразу збільшується на два рахунки, тоді як тривалість видиху має дорівнювати тривалості затримки на видиху.',
      },
      legendTitle: 'Позначення фаз у тренажері',
      legendItems: [
        {
          code: 'ВД',
          name: 'Вдих',
          desc: 'М’ячик підіймається з нижньої вершини вгору по лівій стороні трикутника.',
        },
        {
          code: 'ЗЗ',
          name: 'Закрита затримка дихання',
          desc: 'М’ячик рухається горизонтально по верхній стороні трикутника на затримці після вдиху.',
        },
        {
          code: 'В+ПЗ',
          name: 'Видих разом із порожньою затримкою',
          desc: 'М’ячик спускається по правій стороні вниз до початкової точки.',
        },
      ],
      levelsTitle: 'Рівні практики у тренажері',
      lapsWord: 'кіл',
      goToTrainer: 'Перейти до тренажера',
    },
    safety: {
      modalTitle: 'Перед початком практики',
      sectionTitle: 'Правила безпечної практики',
      disclaimer:
        'Цей застосунок призначений виключно для ознайомчих і тренувальних цілей та не замінює консультацію з лікарем або інструктором.',
      items: [
        {
          title: 'Безпечне середовище',
          text: 'Практикуйте лише в спокійній обстановці, сидячи. Категорично заборонено виконувати затримки дихання у воді (ванна, басейн, водойма), під час керування транспортом або в ситуаціях, де втрата свідомості може призвести до травми.',
        },
        {
          title: 'Поступовість',
          text: 'Не форсуйте дихання і не намагайтеся «перетерпіти» сильне бажання вдихнути. Збільшуйте тривалість затримок поступово, орієнтуючись на комфорт.',
        },
        {
          title: 'Коли зупинитися',
          text: "Негайно припиніть вправу, якщо з'явилося запаморочення, потемніння в очах, шум у вухах, прискорене серцебиття, тремтіння чи тривожність. Сядьте зручніше та кілька хвилин дихайте вільно й рівно.",
        },
        {
          title: 'Протипоказання',
          text: 'Утримайтеся від практик із затримкою дихання або проконсультуйтеся з лікарем, якщо у вас є неконтрольований артеріальний тиск, серцево-судинні захворювання, епілепсія, гострі респіраторні інфекції, сильна перевтома або під час вагітності.',
        },
      ],
      checkboxLabel:
        "Я розумію правила безпечної практики, не маю відомих мені протипоказань і зобов'язуюся не виконувати вправи у воді або за кермом.",
      confirmButton: 'Почати практику',
      cancelButton: 'Закрити',
    },
    aboutPage: {
      title: 'Про проєкт',
      body: 'BreathHolding — це спокійний візуальний тренажер для регулярної практики кумбхаки та пранаями за покроковою таблицею дихальних циклів. Проєкт створено з любов’ю, щоб підтримувати уважну та послідовну щоденну практику без відволікання на секундомір.',
    },
    contactsPage: {
      title: 'Контакти',
      body: 'Тут будуть розміщені контактні дані, посилання на соцмережі або форма зворотного зв’язку.',
    },
    footer: {
      rights: 'Усі права захищено.',
    },
  },
  en: {
    brand: 'BreathHolding',
    nav: {
      home: 'Trainer',
      description: 'Method Guide',
      about: 'About',
      contacts: 'Contacts',
    },
    trainer: {
      title: 'Breathing Trainer',
      subtitle: 'Follow the ball smoothly along each side of the triangle',
      levelLabel: 'Level',
      inhalePrefix: 'IN',
      ready: 'Ready to begin',
      paused: 'Paused',
      completedTitle: 'Level Complete!',
      completedText: 'Great job! You can repeat this level or continue to the next one.',
      nextLevel: 'Next Level',
      repeatLevel: 'Repeat Level',
      start: 'Start',
      resume: 'Resume',
      pause: 'Pause',
      reset: 'Reset',
      prevRow: 'Previous cycle',
      nextRow: 'Next cycle',
      soundOn: 'Sound On',
      soundOff: 'Sound Off',
      lap: 'Cycle',
      of: 'of',
      elapsed: 'Elapsed',
      total: 'Total',
      secShort: 's',
      minShort: 'min',
      spaceHint: 'Tip: press Spacebar to start or pause the session',
      safetyLink: 'Safe Practice Guidelines',
      phases: {
        inhale: 'Inhale',
        hold: 'Closed Hold',
        exhale: 'Exhale + Empty Hold',
      },
      phasesShort: {
        inhale: 'IN',
        hold: 'CH',
        exhale: 'EX+EH',
      },
      tableTitle: 'Level Schedule',
      tableHint: 'Click any row to jump directly to that cycle',
      columns: {
        step: '#',
        inhale: 'IN',
        hold: 'CH',
        exhale: 'EX+EH',
      },
    },
    descriptionPage: {
      title: 'Kumbhaka — Method Guide',
      introParagraphs: [
        'Kumbhaka (Sanskrit: कुम्भक, literally “pot” or “vessel”) is breath retention in pranayama (yogic breathing practices). The name comes from the image of a vessel holding water or air — likewise, the practice gently holds prana (vital energy) within.',
        'In classical texts, kumbhaka is regarded as a key element of pranayama, credited with stabilizing attention and calming the fluctuations of the mind.',
      ],
      pranayamaHeading: 'Pranayama',
      posture: {
        title: 'I. Posture',
        tibetan: [
          'ཟབ་མོ་སྦྱོར་བ་བཞི་ལྡན་གྱིས། བུམ་ཅན་དབང་དུ་བྱེད་པའི་ཐབས།',
          'ལུས་གནད་རྣམ་སྣང་ཆོས་བདུན་ལྡན། ལག་གཡས་པུས་གོང་གཡོན་དང་གཡས།',
          'སྙིང་ཁར་བཏུད་དེ་སེ་གོལ་གཏོག',
        ],
        text: 'The method of mastering kumbhaka through the four profound applications. Seated in the seven-point posture of Vairochana, touch the left knee with the right hand, then the right knee, then the chest, and then snap the fingers.',
        imageAlt: 'Seated posture for pranayama and kumbhaka practice',
      },
      concentration: {
        title: 'II. Concentration',
        paragraphs: [
          'The method of concentration consists in attentively following the flow of the breath.',
          'During this practice, maintain steady presence without distraction, focusing your awareness on the four phases of pranayama: inhalation, retention after inhalation (“closed hold”), exhalation, and retention after exhalation (“empty hold”).',
        ],
      },
      breathingMethod: {
        title: 'III. Breathing Method',
        tibetan: [
          'རླུང་གནད་བཞི་ཕྱག་སྲེབ་པ་སྟེ། བཞི་ཕྱག་འདུག་སྐྱིལ་འཕེན་སྟོང་ནས།',
          'རྫོགས་འདུག་དྲུག་སྐྱིལ་འཕེན་སྟོང་རྫོགས། བཞི་རྫོགས་གཉིས་སུ་སྐྱིལ་བ་སོགས།',
          'སྐྱིལ་བ་འཕེན་སྟོང་ཉིས་ལྡབ་བར། རླུང་སྦྱོར་སྐྱིལ་བསྐྱེད་འཕེན་སྟོང་མཉམ།',
        ],
        text: 'The breathing method is based on cycles of four counts: starting with four counts each for inhalation, closed retention, and exhalation together with empty retention, you progress to four counts of inhalation, six counts of closed retention, and four counts for exhalation with empty retention. Inhalation remains one cycle while closed retention increases up to two cycles, and so on — increasing closed retention by two counts each time until it becomes twice as long as exhalation plus empty retention, while exhalation and empty retention remain equal in length.',
      },
      legendTitle: 'Trainer Phase Legend',
      legendItems: [
        {
          code: 'IN',
          name: 'Inhale',
          desc: 'The ball moves upward along the left edge from the bottom vertex to the top-left vertex.',
        },
        {
          code: 'CH',
          name: 'Closed Breath Hold',
          desc: 'The ball glides horizontally across the top edge while holding the breath.',
        },
        {
          code: 'EX+EH',
          name: 'Exhale + Empty Hold',
          desc: 'The ball descends along the right edge back down to the starting point.',
        },
      ],
      levelsTitle: 'Practice Levels in the Trainer',
      lapsWord: 'cycles',
      goToTrainer: 'Open Trainer',
    },
    safety: {
      modalTitle: 'Before You Begin',
      sectionTitle: 'Safe Practice Guidelines',
      disclaimer:
        'This application is intended solely for educational and practice purposes and does not replace advice from a doctor or qualified instructor.',
      items: [
        {
          title: 'Safe Environment',
          text: 'Practice only in a calm setting while seated. Never perform breath holds in or near water (bath, pool, open water), while driving, or in any situation where losing consciousness could cause injury.',
        },
        {
          title: 'Gradual Progress',
          text: 'Do not force your breath or push through a strong urge to inhale. Increase breath-hold durations gradually, guided by comfort.',
        },
        {
          title: 'When to Stop',
          text: 'Stop the exercise immediately if you feel dizziness, lightheadedness, ringing in the ears, rapid heartbeat, trembling, or anxiety. Sit comfortably and breathe naturally and evenly for a few minutes.',
        },
        {
          title: 'Contraindications',
          text: 'Avoid breath-holding practices or consult a physician if you have uncontrolled blood pressure, cardiovascular conditions, epilepsy, acute respiratory infections, severe fatigue, or if you are pregnant.',
        },
      ],
      checkboxLabel:
        'I understand the safe practice guidelines, have no known contraindications, and agree never to practice in water or while driving.',
      confirmButton: 'Begin Practice',
      cancelButton: 'Close',
    },
    aboutPage: {
      title: 'About the Project',
      body: 'BreathHolding is a calm visual trainer for regular kumbhaka and pranayama practice following a structured progression of breathing cycles. Created to support steady, attentive daily practice without needing to watch a stopwatch.',
    },
    contactsPage: {
      title: 'Contacts',
      body: 'Contact details, links, or a feedback channel will be placed here.',
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },
};
