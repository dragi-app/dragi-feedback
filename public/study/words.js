const words={
 "uk": {
  "0": "3 місяці Dragi за відгук",
  "1": "Повний доступ без картки й автоматичного продовження.",
  "2": "Демо · Відповіді не надсилаються, доступ не активується.",
  "3": "План|Початок заняття|Один урок|Кілька уроків|Без напряму|НМТ",
  "13": "Надіслати відгук",
  "14": "Назад",
  "21": "Як використовуємо відповідь",
  "23": "Так|Уже склав або склала|Плани змінилися|Обираю для іншої людини",
  "24": "Не вдалося зберегти. Спробуй ще раз.",
  "25": "Це запрошення недійсне або вже використане."
 },
 "en": {
  "0": "3 months of Dragi for feedback",
  "1": "Full access. No card or automatic renewal.",
  "2": "Demo · No responses sent or access granted.",
  "3": "Plan|Started|One lesson|Several lessons|No course|NMT",
  "13": "Send feedback",
  "14": "Back",
  "21": "How we use your response",
  "23": "Yes|Already took it|Plans changed|Choosing for someone else",
  "24": "Could not save. Please try again.",
  "25": "Invalid or already used invitation."
 },
 "es": {
  "0": "3 meses de Dragi por tu opinión",
  "1": "Acceso completo sin tarjeta ni renovación automática.",
  "2": "Demo · No se envían respuestas ni se activa el acceso.",
  "3": "Plan|Inicio|Una lección|Varias lecciones|Sin curso|NMT",
  "13": "Enviar opinión",
  "14": "Volver",
  "21": "Cómo usamos tu respuesta",
  "23": "Sí|Ya lo hice|Cambiaron mis planes|Elijo para otra persona",
  "24": "Error al guardar. Inténtalo otra vez.",
  "25": "Invitación no válida o ya utilizada."
 },
 "de": {
  "0": "3 Monate Dragi für dein Feedback",
  "1": "Voller Zugang ohne Karte und automatische Verlängerung.",
  "2": "Demo · Keine Übermittlung oder Freischaltung.",
  "3": "Plan|Einstieg|Eine Lektion|Mehrere Lektionen|Kein Kurs|NMT",
  "13": "Feedback senden",
  "14": "Zurück",
  "21": "So nutzen wir deine Antwort",
  "23": "Ja|Schon abgelegt|Pläne geändert|Ich wähle für jemand anderen",
  "24": "Speichern fehlgeschlagen. Versuche es erneut.",
  "25": "Einladung ungültig oder bereits verwendet."
 }
};
const questions={
 "goal": [
  [
   "Що хотілося отримати від Dragi на початку?",
   "Заговорити в повсякденних ситуаціях",
   "Краще розуміти на слух",
   "Поповнити словниковий запас",
   "Легко й цікаво розібратися в граматиці",
   "Спробувати новий спосіб навчання",
   "Глибше зрозуміти логіку мови й причини винятків",
   "Навчитися будувати власні речення",
   "Подолати страх говорити з людьми",
   "Виробити звичку займатися щодня"
  ],
  [
   "What did you hope to get from Dragi at first?",
   "Speak in everyday situations",
   "Understand spoken language",
   "Build vocabulary",
   "Learn grammar in a fun, simple way",
   "Try a new way to study",
   "Understand the logic of the language and its exceptions in depth",
   "Build my own sentences",
   "Overcome my fear of speaking",
   "Build a daily study habit"
  ],
  [
   "¿Qué esperabas conseguir con Dragi al principio?",
   "Hablar en situaciones cotidianas",
   "Entender mejor lo que oigo",
   "Ampliar mi vocabulario",
   "Aprender gramática de forma fácil y divertida",
   "Probar otra forma de estudiar",
   "Entender a fondo la lógica del idioma y sus excepciones",
   "Formar mis propias frases",
   "Perder el miedo a hablar",
   "Crear un hábito diario"
  ],
  [
   "Was hast du dir anfangs von Dragi erhofft?",
   "Im Alltag sprechen",
   "Gesprochenes besser verstehen",
   "Wortschatz erweitern",
   "Grammatik einfach und mit Spaß lernen",
   "Eine neue Lernmethode ausprobieren",
   "Die Logik der Sprache und Ausnahmen tief verstehen",
   "Eigene Sätze bilden",
   "Die Angst vorm Sprechen überwinden",
   "Täglich lernen zur Gewohnheit machen"
  ]
 ],
 "examgoal": [
  [
   "Для чого ти відкрив Dragi вперше?",
   "Підготуватися до всього НМТ",
   "Розібрати складну тему",
   "Перевірити себе на тестах",
   "Знайти план підготовки",
   "Обрати матеріали для іншої людини"
  ],
  [
   "Why did you first open Dragi?",
   "Prepare for the whole NMT",
   "Understand a hard topic",
   "Try practice tests",
   "Find a study plan",
   "Choose material for someone else"
  ],
  [
   "¿Para qué abriste Dragi?",
   "Preparar todo el NMT",
   "Entender un tema difícil",
   "Hacer pruebas",
   "Encontrar un plan",
   "Elegir material para otra persona"
  ],
  [
   "Warum hast du Dragi geöffnet?",
   "Für den gesamten NMT lernen",
   "Ein schwieriges Thema verstehen",
   "Probetests machen",
   "Einen Lernplan finden",
   "Material für andere suchen"
  ]
 ],
 "unknown": [
  [
   "Що привело тебе в Dragi?",
   "Підготовка до НМТ",
   "Вивчення мови",
   "Пошук конкретної теми",
   "Рекомендація іншої людини",
   "Просто цікавість"
  ],
  [
   "What brought you to Dragi?",
   "NMT prep",
   "Learning a language",
   "A specific topic",
   "Someone recommended it",
   "Just exploring"
  ],
  [
   "¿Qué te trajo a Dragi?",
   "Preparar el NMT",
   "Aprender idiomas",
   "Un tema concreto",
   "Una recomendación",
   "Curiosidad"
  ],
  [
   "Was hat dich zu Dragi geführt?",
   "NMT-Vorbereitung",
   "Eine Sprache lernen",
   "Ein bestimmtes Thema",
   "Eine Empfehlung",
   "Neugier"
  ]
 ],
 "scene": [
  [
   "На чому ти зупинився або зупинилася в Dragi?",
   "Вибір курсу або розкладу",
   "План на сьогодні",
   "Відео чи пояснення",
   "Калібрування або вправа",
   "Результат уроку чи вибір наступної теми",
   "Пропозиція підписки",
   "Пропозиція безкоштовного пробного періоду"
  ],
  [
   "Where did you stop in Dragi?",
   "Choosing a course or schedule",
   "Today’s plan",
   "Video or explanation",
   "Placement or exercise",
   "Lesson result or next topic",
   "Subscription offer",
   "Free trial offer"
  ],
  [
   "¿Dónde paraste en Dragi?",
   "Elegir curso u horario",
   "Plan del día",
   "Vídeo o explicación",
   "Prueba de nivel o ejercicio",
   "Resultado o tema siguiente",
   "Oferta de suscripción",
   "Oferta de prueba gratuita"
  ],
  [
   "Wo hast du in Dragi aufgehört?",
   "Kurs oder Zeitplan wählen",
   "Tagesplan",
   "Video oder Erklärung",
   "Einstufung oder Übung",
   "Ergebnis oder nächstes Thema",
   "Abo-Angebot",
   "Angebot einer kostenlosen Testphase"
  ]
 ],
 "reason": [
  [
   "Чому ти вирішив або вирішила зупинитися саме тут?",
   "Вартість або умови доступу",
   "Не розумію, куди натиснути",
   "Зміст чи складність заняття",
   "Щось не спрацювало",
   "Не бачу, чого навчуся",
   "Закінчився час або змінилися плани",
   "Мені вистачило або я досі займаюся"
  ],
  [
   "Why did you decide to stop here?",
   "Cost or access terms",
   "Unclear where to tap",
   "Lesson material or level",
   "Something didn’t work",
   "Unclear what I’d learn",
   "Time or plans changed",
   "I was done or still use Dragi"
  ],
  [
   "¿Por qué decidiste parar aquí?",
   "Precio o condiciones de acceso",
   "No sabía dónde pulsar",
   "Contenido o dificultad",
   "Algo falló",
   "No sabía qué aprendería",
   "Falta de tiempo o cambio de planes",
   "Ya era suficiente o sigo usando Dragi"
  ],
  [
   "Warum hast du hier aufgehört?",
   "Kosten oder Zugang",
   "Ich wusste nicht, wo ich tippen sollte",
   "Inhalt oder Schwierigkeit",
   "Etwas funktionierte nicht",
   "Lernziel unklar",
   "Zeit oder Pläne änderten sich",
   "Ich war fertig oder nutze Dragi noch"
  ]
 ],
 "d0": [
  [
   "Що в умовах доступу викликало сумніви?",
   "Загальна сума",
   "Треба було оплатити тривалий період одразу",
   "Потрібна картка",
   "Побоювання автоматичного списання",
   "Неясно, що доступно безкоштовно",
   "Ще не зрозуміло, чи варте воно оплати"
  ],
  [
   "Which access terms gave you doubts?",
   "Total price",
   "Paying for a long period upfront",
   "Card required",
   "Concern about automatic charges",
   "Unclear what was free",
   "Unsure it was worth paying for"
  ],
  [
   "¿Qué condición de acceso te generó dudas?",
   "Importe total",
   "Pagar un período largo por adelantado",
   "Se pedía tarjeta",
   "Temor al cobro automático",
   "No sabía qué era gratis",
   "Aún no sabía si valía la pena"
  ],
  [
   "Welche Zugangsbedingung machte dich unsicher?",
   "Gesamtpreis",
   "Lange Laufzeit im Voraus zahlen",
   "Karte erforderlich",
   "Sorge vor automatischer Abbuchung",
   "Unklar, was kostenlos war",
   "Nutzen noch unklar"
  ]
 ],
 "d1": [
  [
   "Що саме не вдалося знайти в Dragi?",
   "Відкрити перше заняття",
   "Повернутися до перерваного",
   "Повторити або підняти складність",
   "Перейти до наступного уроку",
   "Змінити курс або рівень"
  ],
  [
   "What were you trying to do?",
   "Start the first lesson",
   "Resume a session",
   "Repeat or increase difficulty",
   "Start the next lesson",
   "Change course or level"
  ],
  [
   "¿Qué intentabas hacer?",
   "Empezar la primera lección",
   "Retomar la sesión",
   "Repetir o subir la dificultad",
   "Ir a la siguiente lección",
   "Cambiar de curso o nivel"
  ],
  [
   "Was wolltest du tun?",
   "Erste Lektion starten",
   "Weitermachen",
   "Wiederholen oder Schwierigkeit erhöhen",
   "Nächste Lektion starten",
   "Kurs oder Stufe ändern"
  ]
 ],
 "d2": [
  [
   "Що найточніше описує заняття?",
   "Завдання надто прості",
   "Завдання надто складні",
   "Було забагато повторів",
   "Довго чекати до першої практики",
   "Очікувався інший тип вправ",
   "Тема мені не потрібна"
  ],
  [
   "What best describes the session?",
   "Too easy",
   "Too hard",
   "Too repetitive",
   "Too long before practice",
   "Expected a different exercise type",
   "Topic wasn’t relevant"
  ],
  [
   "¿Cómo fue la sesión?",
   "Muy fácil",
   "Muy difícil",
   "Demasiada repetición",
   "Tardé en llegar a la práctica",
   "Esperaba otro tipo de ejercicio",
   "El tema no me servía"
  ],
  [
   "Wie war die Lektion?",
   "Zu leicht",
   "Zu schwer",
   "Zu viele Wiederholungen",
   "Zu lange bis zur Übung",
   "Andere Übungen erwartet",
   "Thema passte nicht"
  ]
 ],
 "d3": [
  [
   "Що саме не спрацювало?",
   "Вхід чи реєстрація",
   "Відео або звук",
   "Перевірка відповіді",
   "Кнопка або перехід",
   "Збереження прогресу",
   "Застосунок завис чи закрився"
  ],
  [
   "What didn’t work?",
   "Sign-in or registration",
   "Video or audio",
   "Answer grading",
   "Button or navigation",
   "Saving progress",
   "App froze or closed"
  ],
  [
   "¿Qué falló?",
   "Inicio de sesión o registro",
   "Vídeo o audio",
   "Corrección",
   "Botón o navegación",
   "Guardado del progreso",
   "La aplicación se bloqueó o cerró"
  ],
  [
   "Was funktionierte nicht?",
   "Anmeldung oder Registrierung",
   "Video oder Ton",
   "Antwortbewertung",
   "Schaltfläche oder Navigation",
   "Fortschritt speichern",
   "App hing oder schloss sich"
  ]
 ],
 "d4": [
  [
   "Чого тоді бракувало найбільше?",
   "Прикладу того, що я зможу зробити",
   "Пояснення моєї помилки",
   "Розуміння, що означає моя сходинка",
   "Доказу, що я запам’ятав матеріал",
   "Зв’язку з реальною метою"
  ],
  [
   "What was missing?",
   "Example of what I’d be able to do",
   "Explanation of my mistake",
   "Meaning of my level",
   "Proof that I remembered it",
   "Link to my goal"
  ],
  [
   "¿Qué faltaba?",
   "Ejemplo de lo que podría hacer",
   "Explicación del error",
   "Significado de mi nivel",
   "Prueba de que lo recordaba",
   "Relación con mi objetivo"
  ],
  [
   "Was fehlte?",
   "Beispiel für das Lernziel",
   "Erklärung meines Fehlers",
   "Bedeutung meiner Stufe",
   "Nachweis, dass ich es behalten habe",
   "Bezug zu meinem Ziel"
  ]
 ],
 "d5": [
  [
   "Чому на заняття не вистачило часу або змінилися плани?",
   "Мене перервали",
   "Заняття тривало довше, ніж очікувалося",
   "Відклав на потім без конкретного часу",
   "Потреба в навчанні зникла",
   "Перейшов до іншого способу навчання"
  ],
  [
   "What happened that day?",
   "I was interrupted",
   "The session took longer than expected",
   "I put it off without a date",
   "I no longer needed it",
   "I switched learning methods"
  ],
  [
   "¿Qué pasó ese día?",
   "Me interrumpieron",
   "Duró más de lo esperado",
   "Lo dejé para otro día sin fecha",
   "Ya no lo necesitaba",
   "Cambié de método"
  ],
  [
   "Was passierte an dem Tag?",
   "Ich wurde unterbrochen",
   "Es dauerte länger als erwartet",
   "Ohne Termin verschoben",
   "Der Bedarf entfiel",
   "Ich wechselte die Lernmethode"
  ]
 ],
 "d6": [
  [
   "Як ти зрозумів, що на сьогодні досить?",
   "Завершив заплановане",
   "Отримав відповідь на своє питання",
   "Спробував застосунок із цікавості",
   "Досі займаюся, коли потрібно",
   "Вирішив, що далі завдань немає"
  ],
  [
   "How did you decide you were done?",
   "Finished my plan",
   "Got the answer I needed",
   "I was just exploring",
   "I still use it as needed",
   "I thought there was nothing left"
  ],
  [
   "¿Cómo decidiste que era suficiente?",
   "Terminé el plan",
   "Encontré la respuesta",
   "Solo tenía curiosidad",
   "Lo sigo usando cuando hace falta",
   "Pensé que no había más"
  ],
  [
   "Wann war es genug?",
   "Plan erledigt",
   "Frage beantwortet",
   "Ich wollte es nur ausprobieren",
   "Nutze es noch bei Bedarf",
   "Ich dachte, es gab nichts mehr"
  ]
 ],
 "story": [
  [
   "Що ти відчув або відчула в цей момент?",
   "Що саме було незрозуміло або незручно в цей момент?",
   "Що було на екрані та де ти шукав потрібну дію?",
   "Який конкретний приклад із заняття тобі запам’ятався?",
   "Що ти натиснув і що сталося після цього?",
   "Що ти сподівався вміти після заняття? Як перевірив результат?",
   "Розкажи, що саме вплинуло на твоє рішення. Що нам варто змінити?",
   "За чим ти зрозумів, що отримав потрібне?",
   "Розкажи, що саме вплинуло на твоє рішення. Що нам варто змінити?"
  ],
  [
   "How did you feel at that moment?",
   "What felt unclear or awkward at that point?",
   "What was on screen and where did you look?",
   "What specific example do you remember from the session?",
   "What did you tap and what happened next?",
   "What did you want to be able to do? How did you check?",
   "What influenced your decision? What should we change?",
   "How did you know you got what you needed?",
   "What influenced your decision? What should we change?"
  ],
  [
   "¿Cómo te sentiste en ese momento?",
   "¿Qué te resultó confuso o incómodo en ese momento?",
   "¿Qué viste y dónde buscaste la opción?",
   "¿Qué ejemplo concreto recuerdas de la sesión?",
   "¿Qué pulsaste y qué pasó después?",
   "¿Qué esperabas saber hacer y cómo lo comprobaste?",
   "¿Qué influyó en tu decisión? ¿Qué deberíamos cambiar?",
   "¿Cómo supiste que ya tenías lo que necesitabas?",
   "¿Qué influyó en tu decisión? ¿Qué deberíamos cambiar?"
  ],
  [
   "Wie hast du dich dabei gefühlt?",
   "Was war in diesem Moment unklar oder umständlich?",
   "Was war zu sehen und wo hast du gesucht?",
   "Welches konkrete Beispiel ist dir in Erinnerung geblieben?",
   "Was hast du angetippt und was ist passiert?",
   "Was wolltest du danach können und wie hast du es geprüft?",
   "Was hat deine Entscheidung beeinflusst? Was sollten wir ändern?",
   "Woran hast du gemerkt, dass dein Ziel erreicht war?",
   "Was hat deine Entscheidung beeinflusst? Was sollten wir ändern?"
  ]
 ],
 "intro": [
  [
   "Привіт, я Кирило, засновник Dragi. Хочу зрозуміти, де наші уроки допомагають, а де губиться бажання продовжувати. За твоїм прикладом ми виберемо, що виправити першим. Дякую за відвертість!",
   "Твої відповіді"
  ],
  [
   "Hi, I’m Kyrylo, founder of Dragi. I want to know when our lessons help and when it gets hard to keep going. Your example will help us choose what to fix first. Thanks for being honest!",
   "Your answers"
  ],
  [
   "Hola, soy Kyrylo, el fundador de Dragi. Quiero entender cuándo te ayudan las lecciones y cuándo cuesta seguir. Tu ejemplo nos ayudará a decidir qué mejorar primero. ¡Gracias por tu sinceridad!",
   "Tus respuestas"
  ],
  [
   "Hallo, ich bin Kyrylo, Gründer von Dragi. Ich möchte verstehen, wann unsere Lektionen helfen und wann das Weiterlernen schwerfällt. Dein Beispiel hilft uns bei der Wahl der ersten Verbesserung. Danke für deine Offenheit!",
   "Deine Antworten"
  ]
 ],
 "why": [
  [
   "Що завадило почати навчання на етапі вибору курсу чи розкладу?",
   "Чому з плану на сьогодні не вдалося перейти до уроку?",
   "Що завадило продовжити після пояснення?",
   "Чому ти зупинився або зупинилася на вправі?",
   "Що завадило почати наступний урок після результату?",
   "Що зупинило тебе на екрані підписки?",
   "Що завадило скористатися безкоштовним пробним періодом?"
  ],
  [
   "What kept you from choosing a course or schedule and getting started?",
   "What kept you from starting the lesson from your daily plan?",
   "What stopped you after the explanation?",
   "Why did you stop at the exercise?",
   "What kept you from starting the next lesson after seeing your result?",
   "What made you pause at the subscription offer?",
   "What kept you from starting the free trial?"
  ],
  [
   "¿Qué te frenó al elegir curso u horario para empezar?",
   "¿Qué te impidió iniciar la clase desde el plan diario?",
   "¿Qué te frenó tras la explicación?",
   "¿Por qué paraste en el ejercicio?",
   "¿Qué te impidió empezar otra clase tras ver el resultado?",
   "¿Qué te frenó en la oferta de suscripción?",
   "¿Qué te impidió probar el periodo gratuito?"
  ],
  [
   "Was hat dich bei der Kurs- oder Zeitwahl aufgehalten?",
   "Was hat dich im Tagesplan am Start gehindert?",
   "Was hat dich nach der Erklärung aufgehalten?",
   "Warum hast du bei der Übung aufgehört?",
   "Was hat dich nach dem Ergebnis von der nächsten Lektion abgehalten?",
   "Was hat dich beim Abo-Angebot aufgehalten?",
   "Was hat dich von der kostenlosen Testphase abgehalten?"
  ]
 ],
 "exam": [
  [
   "Чи досі актуальна підготовка до НМТ?",
   "Так",
   "Уже склав або склала",
   "Плани змінилися",
   "Обираю для іншої людини"
  ],
  [
   "Are you still preparing for the NMT?",
   "Yes",
   "Already took it",
   "Plans changed",
   "Choosing for someone else"
  ],
  [
   "¿Sigues preparando el NMT?",
   "Sí",
   "Ya lo hice",
   "Cambiaron mis planes",
   "Elijo para otra persona"
  ],
  [
   "Bereitest du dich noch auf den NMT vor?",
   "Ja",
   "Schon abgelegt",
   "Pläne geändert",
   "Ich wähle für jemand anderen"
  ]
 ]
};
const labels=[
 [
  "≈ 2 хвилини",
  "Обери найближчий варіант або напиши свій.",
  "Своя відповідь",
  "Далі",
  "Мінімум 15 знаків",
  "Мінімум 5 знаків",
  "Готово",
  "Що ти відчув або відчула в цей момент?",
  "Розкажи, що саме вплинуло на твоє рішення. Що нам варто змінити?",
  "Пошта твого акаунта Dragi",
  "Вкажи адресу, з якою реєструвався або реєструвалася в Dragi. За нею звіримо твої відповіді з історією занять, відкриємо доступ і надішлемо підтвердження.",
  "Перевір формат адреси",
  "Дуже дякуємо за відвертість!",
  "Найближчим часом відкриємо тобі повний доступ на 3 місяці й надішлемо лист із підтвердженням.",
  "Можна написати тобі ще раз?",
  "Хочемо краще зрозуміти твій досвід. Чи можемо запросити тебе поштою на 10 хвилин розмови без камери? Можна з телефону. Це добровільно й не впливає на доступ.",
  "Так, запросіть на розмову",
  "Можна одне запитання поштою",
  "Ні, дякую",
  "Дякуємо за твій час!",
  "Твої відповіді допоможуть нам зробити Dragi кращим.",
  "У демо введи вигадану адресу, наприклад test@example.org.",
  "Кілька виборів, короткий коментар і пошта для доступу.",
  "Чому ти вирішив або вирішила зупинитися саме тут?",
  "Без імен і контактів у коментарі.",
  "На чому ти зупинився або зупинилася в Dragi?",
  "Згадай останній екран. Обери найближчий варіант."
 ],
 [
  "≈ 2 minutes",
  "Choose the closest option or write your own.",
  "My own answer",
  "Continue",
  "At least 15 characters",
  "At least 5 characters",
  "Ready",
  "How did you feel at that moment?",
  "What influenced your decision? What should we change?",
  "Your Dragi account email",
  "Enter the email you registered with. We’ll use it to compare your answers with your learning history, grant access and send confirmation.",
  "Check the email format",
  "Thank you for being honest!",
  "We’ll give you 3 months of full access shortly and email you a confirmation.",
  "May we email you again?",
  "We’d like to understand your experience better. May we email you an invitation to a 10-minute audio call? A phone is fine. It’s optional and won’t affect access.",
  "Yes, invite me to a call",
  "One question by email is fine",
  "No, thanks",
  "Thanks for your time!",
  "Your feedback will help us improve Dragi.",
  "Use a fictional address in the demo, e.g. test@example.org.",
  "A few choices, a brief comment and your email for access.",
  "Why did you decide to stop here?",
  "Please leave names and contact details out of your comment.",
  "Where did you stop in Dragi?",
  "Think of the last screen. Choose the closest option."
 ],
 [
  "≈ 2 minutos",
  "Elige una opción o escribe tu respuesta.",
  "Mi propia respuesta",
  "Continuar",
  "Mínimo 15 caracteres",
  "Mínimo 5 caracteres",
  "Listo",
  "¿Cómo te sentiste en ese momento?",
  "¿Qué influyó en tu decisión? ¿Qué deberíamos cambiar?",
  "Correo de tu cuenta de Dragi",
  "Indica el correo con el que te registraste. Lo usaremos para comparar tus respuestas con tu historial de estudio, activar el acceso y enviarte la confirmación.",
  "Revisa el formato del correo",
  "¡Gracias por tu sinceridad!",
  "Pronto activaremos 3 meses de acceso completo y te enviaremos un correo de confirmación.",
  "¿Podemos volver a escribirte?",
  "Queremos entender mejor tu experiencia. ¿Podemos invitarte por correo a una llamada de 10 minutos sin cámara? Puedes usar el móvil. Es opcional y no afecta al acceso.",
  "Sí, invítame a la llamada",
  "Solo una pregunta por correo",
  "No, gracias",
  "¡Gracias por tu tiempo!",
  "Tus respuestas nos ayudarán a mejorar Dragi.",
  "En la demo usa una dirección ficticia como test@example.org.",
  "Unas opciones, un comentario breve y tu correo para el acceso.",
  "¿Por qué decidiste parar aquí?",
  "Evita nombres y datos de contacto en el comentario.",
  "¿Dónde paraste en Dragi?",
  "Piensa en la última pantalla y elige la más parecida."
 ],
 [
  "Ca. 2 Minuten",
  "Wähle die passendste Option oder schreibe selbst etwas.",
  "Eigene Antwort",
  "Weiter",
  "Mindestens 15 Zeichen",
  "Mindestens 5 Zeichen",
  "Fertig",
  "Wie hast du dich dabei gefühlt?",
  "Was hat deine Entscheidung beeinflusst? Was sollten wir ändern?",
  "E-Mail-Adresse deines Dragi-Kontos",
  "Gib die Adresse deiner Registrierung an. Damit gleichen wir deine Antworten mit deinem Lernverlauf ab, schalten den Zugang frei und senden dir eine Bestätigung.",
  "Prüfe die E-Mail-Adresse",
  "Danke für deine Offenheit!",
  "Wir schalten bald den vollen Zugang für 3 Monate frei und bestätigen das per E-Mail.",
  "Dürfen wir dir noch einmal schreiben?",
  "Wir möchten deine Erfahrung besser verstehen. Dürfen wir dich per E-Mail zu einem zehnminütigen Gespräch ohne Kamera einladen? Das geht auch am Telefon. Die Teilnahme ist freiwillig und hat keinen Einfluss auf deinen Zugang.",
  "Ja, zum Gespräch einladen",
  "Nur eine Frage per E-Mail",
  "Nein, danke",
  "Danke für deine Zeit!",
  "Deine Antworten helfen uns, Dragi zu verbessern.",
  "Nutze in der Demo eine erfundene Adresse wie test@example.org.",
  "Ein paar Klicks, ein kurzer Kommentar und deine E-Mail für den Zugang.",
  "Warum hast du hier aufgehört?",
  "Bitte keine Namen oder Kontaktdaten im Kommentar.",
  "Wo hast du in Dragi aufgehört?",
  "Denk an den letzten Bildschirm und wähle die passendste Option."
 ]
];
const trial=[
['','Мене насторожили умови або ціна після пробного періоду','Не знайшов, як увімкнути пробний період','Мені не підійшли приклади занять','Не вдалося активувати доступ','Не зрозуміло, що я встигну вивчити','Хочу почати, коли матиму більше часу','Я вже скористався пропозицією або отримав те, що хотів'],
['','The terms or price after the trial worried me','I couldn’t find how to start the trial','The sample lessons didn’t suit me','Activation failed','I wasn’t sure what I could learn during the trial','I wanted to wait until I had time','I used the trial or got what I needed'],
['','Me preocuparon las condiciones o el precio posterior','No encontré cómo empezar la prueba','No me gustaron las clases de ejemplo','Falló la activación','No sabía qué podría aprender en ese tiempo','Preferí esperar a tener tiempo','Ya usé la prueba o conseguí lo que quería'],
['','Die Bedingungen oder der spätere Preis haben mich verunsichert','Ich fand den Start der Testphase nicht','Die Beispiele passten nicht zu mir','Die Aktivierung schlug fehl','Ich wusste nicht, was ich in der Zeit lernen könnte','Ich wollte auf mehr freie Zeit warten','Ich habe die Testphase genutzt oder mein Ziel erreicht']
];
const trialNav=[
['Чого бракувало, щоб почати пробний період?','Помітної кнопки старту','Пояснення кроків активації','Дати першого списання','Інструкції зі скасування','Переліку доступних уроків'],
['What was missing to start the trial?','A visible start button','Activation steps','First payment date','Cancellation instructions','List of included lessons'],
['¿Qué faltaba para iniciar la prueba?','Botón de inicio visible','Pasos de activación','Fecha del primer cobro','Cómo cancelar','Lista de clases incluidas'],
['Was fehlte zum Start der Testphase?','Sichtbarer Startknopf','Anleitung zur Aktivierung','Datum der ersten Zahlung','Hinweise zur Kündigung','Liste der enthaltenen Lektionen']
];
questions.intent=[
['Що ти планував або планувала зробити під час першого візиту?','Одразу пройти заняття','Перевірити свій рівень','Знайти пояснення однієї теми','Скласти план, щоб почати пізніше','Просто подивитися, як усе працює','Підібрати курс для іншої людини'],
['What was your plan for the first visit?','Do a lesson right away','Check my level','Find help with one topic','Make a plan for later','Just explore the app','Find a course for someone else'],
['¿Qué querías hacer en tu primera visita?','Empezar una clase en ese momento','Comprobar mi nivel','Entender un tema concreto','Hacer un plan para más adelante','Solo explorar la aplicación','Elegir un curso para otra persona'],
['Was hattest du beim ersten Besuch vor?','Gleich eine Lektion machen','Mein Niveau prüfen','Ein Thema verstehen','Einen Plan für später machen','Mich einfach umsehen','Einen Kurs für jemand anderen finden']
];
questions.belief=[
['Як тобі тоді здавалося, що потрібно для продовження?','Просто відкрити наступне завдання без оплати','Увімкнути безкоштовний пробний період','Спершу додати картку','Одразу заплатити','Не було зрозуміло, що доступне безкоштовно','Здавалося, що завдання на сьогодні закінчилися'],
['At the time, what did you think you needed to do to continue?','Open the next task for free','Start a free trial','Add a card first','Pay straight away','It was unclear what was free','I thought there were no more tasks today'],
['En ese momento, ¿qué creías que hacía falta para seguir?','Abrir la siguiente actividad gratis','Activar la prueba gratuita','Añadir una tarjeta primero','Pagar de inmediato','No quedaba claro qué era gratis','Creía que ya no había tareas para hoy'],
['Was war deiner Meinung nach damals nötig, um weiterzumachen?','Die nächste Aufgabe kostenlos öffnen','Eine kostenlose Testphase starten','Zuerst eine Karte hinterlegen','Sofort bezahlen','Es war unklar, was kostenlos war','Ich dachte, die Aufgaben für heute wären vorbei']
];
questions.price=[
 ['Яка ціна за місяць повного доступу до Dragi була б для тебе прийнятною?','Лише безкоштовний доступ','Спочатку хочу більше спробувати, щоб оцінити','Не хочу називати суму'],
 ['What monthly price for full Dragi access would feel reasonable?','Only free access','I need to try more before deciding','I prefer not to name a price'],
 ['¿Qué precio mensual te parecería razonable por el acceso completo a Dragi?','Solo lo usaría gratis','Necesito probarlo más para decidir','Prefiero no dar una cifra'],
 ['Welcher monatliche Preis für den vollen Dragi-Zugang wäre für dich angemessen?','Nur kostenlos','Ich möchte erst mehr ausprobieren','Ich möchte keinen Betrag nennen']
];
questions.guarantee=[
 ['Уяви, що за тієї самої ціни Dragi гарантує конкретний результат за умови виконання плану. Як це змінило б час, який ти готовий або готова виділяти на тиждень?','Не змінило б — часу немає','Не змінило б — результат або така гарантія не мотивують','До 30 хвилин більше','На 30–60 хвилин більше','Більш ніж на годину більше','Залежить від умов гарантії'],
 ['Imagine Dragi guaranteed a specific result if you followed the plan, at the same price. How would that change your weekly study time?','No change — I have no time','No change — this would not motivate me','Under 30 minutes more','30–60 minutes more','Over an hour more','It depends on the terms'],
 ['Imagina que Dragi garantizara un resultado concreto al seguir el plan, al mismo precio. ¿Cómo cambiaría tu tiempo semanal de estudio?','Igual, no tengo tiempo','Igual, no me motivaría','Menos de 30 minutos más','Entre 30 y 60 minutos más','Más de una hora adicional','Depende de las condiciones'],
 ['Angenommen, Dragi garantiert bei gleichem Preis ein konkretes Ergebnis, wenn du den Plan einhältst. Wie würde sich deine wöchentliche Lernzeit ändern?','Gar nicht, mir fehlt die Zeit','Gar nicht, das würde mich nicht motivieren','Unter 30 Minuten mehr','30–60 Minuten mehr','Über eine Stunde mehr','Das hängt von den Bedingungen ab']
];
const prompts=[
 ['Сума за місяць і валюта','Наприклад, введи число та назву валюти.','Це уявна ситуація. Такої пропозиції зараз немає.','Якої ознаки користі тобі бракувало на старті?','Що допомогло б зрозуміти, чи цей курс наблизить тебе до мети?','Перевір пошту акаунта й відкрий посилання з листа. Якщо відповідь уже надіслано, повторювати її не потрібно.'],
 ['Monthly amount and currency','Enter a number and currency.','This is a hypothetical question, not a current offer.','What sign of value was missing at the start?','What would help you judge whether this course fits your goal?','Check your account email and open the link in your invitation. If already submitted, no need to repeat.'],
 ['Importe mensual y moneda','Escribe una cifra y la moneda.','Es una situación hipotética. No es una oferta actual.','¿Qué señal de utilidad te faltó al empezar?','¿Qué te ayudaría a saber si el curso te acerca a tu objetivo?','Comprueba tu correo y el enlace de invitación. Si ya respondiste, no hace falta repetir.'],
 ['Monatsbetrag und Währung','Gib eine Zahl und eine Währung ein.','Das ist eine hypothetische Frage, kein aktuelles Angebot.','Woran hättest du den Nutzen zu Beginn erkannt?','Was würde dir zeigen, ob der Kurs zu deinem Ziel passt?','Prüfe deine E-Mail-Adresse und den Link in der Einladung. Wenn du bereits geantwortet hast, ist keine weitere Antwort nötig.']
];
prompts.forEach((v,i)=>{questions.d4[i][0]=v[3];questions.story[i][5]=v[4]})
questions.guarantee[0][3]='Менш ніж на 30 хвилин більше'
