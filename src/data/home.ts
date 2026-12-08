import type { Slide } from "@/components/common/ImageSlider";
import type { CompareProject } from "@/components/common/CompareSlider";
import type { AccordionItem } from "@/components/common/Accordion";
import { PHOTOS as P } from "@/assets/photos";

// Когда будут фото: добавь в slide поле image: '/images/имя.jpg' (файлы кладутся в public/images)

export const INTRO_SLIDES: Slide[] = [
  { caption: "Холл жилого комплекса «Ала-Тоо Резиденс»", tone: "blue", image: P.lobby },
  { caption: "Двор клубного дома «Арча Хаус»", tone: "green", image: P.yard_1 },
  { caption: "Интерьер квартиры в «Ордо Тауэр»", tone: "dusk", image: P.living },
  { caption: "Фасад бизнес-центра «BAITECH Плаза»", tone: "navy", image: P.facade_glass },
];

// Замени этим блок COMPARE_PROJECTS в src/data/home.ts (импорт CompareProject там уже есть)

/**
 * ВРЕМЕННО: рендер и фото — один и тот же снимок, рендер показывается чёрно-белым (grayRender),
 * чтобы было видно, как работает линия. Когда появятся свои рендеры, пиши так:
 *   { label: 'Фасад', render: '/images/p1-fasad-render.jpg', photo: '/images/p1-fasad-photo.jpg' }
 */
const demo = (shots: [string, string][]) => shots.map(([label, src]) => ({ label, render: src, photo: src, grayRender: true }));

export const COMPARE_PROJECTS: CompareProject[] = [
  {
    name: "Ала-Тоо Резиденс",
    shots: demo([
      ["Фасад", P.facade_modern],
      ["Двор", P.yard_1],
      ["Лобби", P.lobby],
      ["Терраса", P.rooftop_1],
      ["Спорт", P.gym_1],
    ]),
  },
  {
    name: "Арча Хаус",
    shots: demo([
      ["Фасад", P.facade_gold],
      ["Двор", P.yard_2],
      ["Холл", P.hall],
      ["Паркинг", P.parking_1],
    ]),
  },
  {
    name: "Ордо Тауэр",
    shots: demo([
      ["Фасад", P.facade_glass],
      ["Лаунж", P.lounge],
      ["Игровая", P.playground_1],
    ]),
  },
  {
    name: "Чолпон-Ата Вилладж",
    shots: demo([
      ["Берег", P.issyk_kul_1],
      ["Виллы", P.issyk_kul_2],
    ]),
  },
];

export const CARE_ITEMS: AccordionItem[] = [
  {
    title: "Комфорт выбора",
    paragraphs: [
      "На страницах проектов собрана вся информация, а для свободных помещений всегда указана стоимость. Мы не скрываем объекты и не просим звонить, чтобы узнать цену.",
      "У каждой квартиры и коммерческого помещения есть отдельная страница с планировками, видами из окон и подробными характеристиками.",
    ],
  },
  {
    title: "Комфорт общения",
    paragraphs: [
      "В отделе продаж работают внимательные сотрудники, которые хорошо знают рынок и продукт и помогают выбрать оптимальный вариант.",
      "Мы пунктуальны и держим слово. Обсудить вопрос можно в удобном для вас канале, в том числе в мессенджерах.",
    ],
  },
  {
    title: "Быть в курсе",
    paragraphs: [
      "После сделки мы сообщаем о ходе строительства, напоминаем о плановых платежах и спрашиваем ваше мнение. Персональный менеджер остаётся на связи.",
    ],
  },
];

export const TRUST_SLIDES: Slide[] = [
  { caption: "Детская площадка «Чуй Парк»", tone: "green", image: P.playground_2 },
  { caption: "Двор «Ала-Тоо Резиденс»", tone: "blue", image: P.yard_3 },
  { caption: "Двор «Арча Хаус»", tone: "dusk", image: P.yard_2 },
  { caption: "Входная группа «Ордо Тауэр»", tone: "navy", image: P.facade_night },
  { caption: "Лобби «Арча Хаус»", tone: "blue", image: P.hall },
];
