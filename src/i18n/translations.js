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
      title: 'Опис методики',
      placeholderBadge: 'Чернетка сторінки — текст буде доповнено',
      intro:
        'Тут буде розміщено детальний опис дихальної методики, правила виконання, рекомендації щодо переходів між рівнями та протипоказання.',
      legendTitle: 'Позначення фаз трикутника',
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
          name: 'Видих разом із пустою затримкою',
          desc: 'М’ячик спускається по правій стороні вниз до початкової точки.',
        },
      ],
      levelsTitle: 'Доступні рівні у тренажері',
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
      body: 'BreathHolding — це простий і спокійний веб-тренажер для регулярної практики дихальних вправ за покроковою таблицею ритмів. Сторінку буде доповнено особистою історією та деталями проєкту.',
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
      title: 'Method Guide',
      placeholderBadge: 'Draft page — full description coming soon',
      intro:
        'This page will hold the full explanation of the breathing method, practice instructions, progression guidelines, and safety notes.',
      legendTitle: 'Triangle Phase Legend',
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
      levelsTitle: 'Available Trainer Levels',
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
      body: 'BreathHolding is a calm, focused web trainer for practicing structured breathing progressions. More details about the project will be added here.',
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
