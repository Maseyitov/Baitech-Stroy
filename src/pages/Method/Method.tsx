import { Helmet } from 'react-helmet-async'
import { COMPANY } from '@/constants'
import SplitTitle from '@/components/motion/SplitTitle'
import LineReveal from '@/components/motion/LineReveal'
import Reveal from '@/components/motion/Reveal'
import Photo from '@/components/ui/Photo'
import NextSection from '@/components/layout/NextSection'
import SectionNav, { type SectionLink } from '@/components/sections/SectionNav'
import WideSlider from '@/components/sections/WideSlider'
import MiniSlider, { type MediaSlide } from '@/components/sections/MiniSlider'
import FeatureRow from '@/components/sections/FeatureRow'
import ScrollCircles from '@/components/sections/ScrollCircles'
import VideoBanner from '@/components/sections/VideoBanner'
import CircleQuote from '@/components/sections/CircleQuote'
import video from '@/assets/video/hero.mp4'
import tower from '@/assets/images/tower.jpg'
import mansion from '@/assets/images/green.jpg'
import palace from '@/assets/images/navy.jpg'
import city from '@/assets/images/dusk.jpg'
import mountain from '@/features/images/img1.jpg'
import poolCourts from '@/features/images/img2.jpg'
import cliff from '@/features/images/img3.jpg'
import estate from '@/features/images/img5.jpg'
import { PHOTOS as P } from '@/assets/photos'

/*
 * Страница «Метод BAITECH» — наш подход к строительству.
 * Фото временные: где src не указан, стоит заглушка с подписью, какое фото нужно.
 * Чтобы заменить — положи файл в src/assets/photos и импортируй вместо заглушки.
 */

const SECTIONS: SectionLink[] = [
  { id: 'metod', label: 'Наш метод' },
  { id: 'sreda', label: 'Среда для жизни' },
  { id: 'sport', label: 'Спорт' },
  { id: 'deti', label: 'Детям' },
  { id: 'sosedi', label: 'Соседство' },
  { id: 'planirovki', label: 'Планировки' },
  { id: 'parking', label: 'Паркинг' },
]

const HERO_SLIDES: MediaSlide[] = [
  { src: P.facade_glass, caption: 'Фасад дома «Ордо Тауэр»' },
  { src: tower, caption: 'Вечерний силуэт «Ордо Тауэр»' },
  { src: mansion, caption: 'Входная группа «Арча Хаус»' },
  { src: mountain, caption: 'Панорама «Ала-Тоо Резиденс»' },
  { src: estate, caption: 'Квартал «Чуй Парк» с высоты' },
  { src: palace, caption: 'Вечерняя подсветка «Ордо Тауэр»' },
]

const STYLE_SLIDES: MediaSlide[] = [
  { src: palace, caption: 'Лобби «Ордо Тауэр»' },
  { src: mansion, caption: 'Входная группа «Арча Хаус»' },
  { src: P.hall, caption: 'Холл жилого этажа «Арча Хаус»' },
  { src: P.facade_gold, caption: 'Детали фасада «BAITECH Плаза»' },
]

const SPORT_SLIDES: MediaSlide[] = [
  { src: poolCourts, caption: 'Бассейн и корты «Чолпон-Ата Вилладж»' },
  { src: P.gym_1, caption: 'Тренажёрный зал «Ордо Тауэр»' },
  { src: P.gym_2, caption: 'Зал функционального тренинга «Ала-Тоо Резиденс»' },
]

const KIDS_SLIDES: MediaSlide[] = [
  { src: P.playground_2, caption: 'Детская площадка во дворе «Чуй Парк»' },
  { src: P.playground_1, caption: 'Игровой городок «Ала-Тоо Резиденс»' },
  { src: P.playground_3, caption: 'Площадка для малышей «Арча Хаус»' },
  { src: estate, caption: 'Двор без машин в «Чуй Парк»' },
]

const LOUNGE_SLIDES: MediaSlide[] = [
  { src: P.lounge, caption: 'Гостиная для жителей «Ордо Тауэр»' },
  { src: P.lounge_fire, caption: 'Каминный зал «Арча Хаус»' },
  { src: palace, caption: 'Двухсветное лобби «Ордо Тауэр»' },
]

const WIDE_SLIDES: MediaSlide[] = [
  { src: cliff, caption: 'Виллы «Чолпон-Ата Вилладж»' },
  { src: P.bishkek_mountains, caption: 'Вид на хребет Ала-Тоо из «Ала-Тоо Резиденс»' },
  { src: city, caption: 'Вечерний Бишкек с крыши «BAITECH Плаза»' },
  { src: P.yard_1, caption: 'Сад внутри квартала «Чуй Парк»' },
  { src: P.issyk_kul_1, caption: 'Берег Иссык-Куля у «Чолпон-Ата Вилладж»' },
  { src: mountain, caption: 'Терраса пентхауса «Ала-Тоо Резиденс»' },
]

const PARKING_SLIDES: MediaSlide[] = [
  { src: P.parking_1, caption: 'Паркинг «Ордо Тауэр»' },
  { src: P.parking_2, caption: 'Навигация в паркинге «BAITECH Плаза»' },
  { src: P.lobby, caption: 'Лифтовой холл «Ордо Тауэр»' },
]

export default function Method() {
  return (
    <div>
      <Helmet>
        <title>Метод BAITECH — как мы строим | {COMPANY.name}</title>
        <meta
          name="description"
          content="Метод BAITECH: надёжность, эстетика и удобство в каждом доме. Дворы без машин, спорт и детские пространства, продуманные планировки и удобный паркинг."
        />
      </Helmet>

      {/* Первый экран */}
      <header className="px-4 pb-4 pt-14 md:px-[8vw] md:pt-24">
        <SplitTitle className="text-[clamp(40px,7vw,96px)]">Метод BAITECH</SplitTitle>
        <Reveal delay={0.6} className="mt-8 max-w-[560px] text-[14px] leading-relaxed md:text-[15px]">
          <p>
            Мы строим не квадратные метры, а среду, в которой хочется жить. Дом должен быть прочным, как горы вокруг
            Бишкека, красивым через десять лет так же, как в день сдачи, и удобным в каждой мелочи — от двора до
            кладовой в паркинге.
          </p>
        </Reveal>
      </header>

      <SectionNav items={SECTIONS} />

      <div className="mt-6 md:mt-10">
        <WideSlider slides={HERO_SLIDES} />
      </div>

      {/* Наш метод */}
      <section id="metod" data-section="metod" className="scroll-mt-[130px] px-4 pt-16 md:px-[8vw] md:pt-24">
        <Reveal className="prose-text ml-auto max-w-[560px]">
          <p>
            Метод BAITECH — это правило, по которому мы проектируем, строим и обслуживаем дома. Каждое решение
            проверяется тремя вопросами: надёжно ли это, красиво ли и удобно ли будет жить. Если хотя бы на один ответ
            «нет», решение переделывается.
          </p>
          <p>
            Поэтому наши дома выдерживают 9 баллов, во дворах нет машин, а в планировках нет лишних метров. Вы
            получаете дом, который со временем становится только ценнее.
          </p>
        </Reveal>
      </section>

      <ScrollCircles rings={['НАДЁЖНОСТЬ', 'ЭСТЕТИКА', 'УДОБСТВО']} words={['Стиль', 'Комфорт', 'Спокойствие']} word="ГАРМОНИЯ">
        <h2 className="text-[22px] md:text-[28px]">Прочность, красота и удобство — в одном доме</h2>
        <p>
          В начале каждого проекта мы отвечаем на вопрос: для кого этот дом? Семьям с детьми, молодым парам, тем, кто
          работает из дома, людям старшего поколения. От ответа зависят планировки, двор, лобби и даже высота
          подоконников.
        </p>
        <p>Так рождается баланс, который чувствуется с первого шага в подъезд — и не теряется через годы.</p>
      </ScrollCircles>

      <FeatureRow title="Своя идея у каждого дома" media={<Photo src={cliff} alt="Виллы «Чолпон-Ата Вилладж»" parallax className="aspect-[4/5] rounded-tr-[clamp(40px,7vw,110px)]" />} mediaRight>
        <p>
          Мы не тиражируем один проект по всему городу. Для каждого участка ищем свою идею: где-то это вид на горы, где-то
          — старые деревья во дворе, где-то — близость к парку. Вокруг этой идеи строится всё остальное: архитектура,
          ландшафт, сервисы.
        </p>
      </FeatureRow>

      <div className="px-4 py-10 md:px-[8vw] md:py-16">
        <LineReveal lines={['Красиво всё —', 'даже то, чего не видно']} className="text-[clamp(30px,4.6vw,64px)]" />
      </div>

      <FeatureRow title="Узнаваемый стиль" media={<MiniSlider slides={STYLE_SLIDES} corner="tr" />}>
        <p>
          Архитектуру, интерьеры лобби и ландшафт мы проектируем вместе с лучшими бюро и держим в одном стиле. Так же
          тщательно, как фасад, отделываем то, что обычно экономят: лестницы, коридоры жилых этажей, колясочные,
          паркинг.
        </p>
      </FeatureRow>

      <FeatureRow title="Комфорт на годы" media={<Photo src={P.yard_2} alt="Двор квартала «Чуй Парк»" parallax className="aspect-[4/3] rounded-tl-[clamp(40px,7vw,110px)]" />} mediaRight>
        <p>
          Ещё на этапе проекта мы продумываем, как жители будут проводить будни и выходные: где гулять с детьми, где
          заниматься спортом, где встречаться с соседями и куда поставить велосипед.
        </p>
        <p>
          В домах есть всё, что разгружает квартиру: кладовые, колясочные, мастерские, зоны для доставки. Квартира
          остаётся для жизни, а не для хранения вещей.
        </p>
      </FeatureRow>

      <VideoBanner video={video} title={['Дом, в который', 'хочется возвращаться']} />

      <CircleQuote
        heading={['Главное —', 'спокойствие']}
        quote={
          <>
            Главное, что даёт метод BAITECH —<br />
            уверенность в своём доме.
          </>
        }
        media={<Photo src={mansion} alt="Клубный дом «Арча Хаус»" parallax className="aspect-[4/3] rounded-tr-[clamp(40px,7vw,110px)]" />}
      >
        <p>
          Каждый день вы видите, что всё работает: лифты, подсветка двора, охрана, уборка. Мы сохраняем дом таким, каким
          он был задуман, — поэтому через годы он выглядит так же, как в день сдачи.
        </p>
      </CircleQuote>

      {/* Среда для жизни */}
      <FeatureRow id="sreda" title="Среда для жизни" media={<Photo src={P.yard_3} alt="Двор без машин в «Арча Хаус»" parallax className="aspect-[4/3] rounded-tl-[clamp(40px,7vw,110px)]" />}>
        <p>
          Двор — это продолжение квартиры. Мы делаем его садом без машин: тихие зоны для отдыха, площадки для детей и
          спорта разведены так, чтобы никто никому не мешал.
        </p>
        <p>
          Сохраняем взрослые деревья, высаживаем растения, которые хорошо переносят климат Чуйской долины, и проводим
          полив и освещение так, чтобы двор был живым круглый год.
        </p>
      </FeatureRow>

      <FeatureRow id="sport" title="Всегда в форме" mediaRight media={<MiniSlider slides={SPORT_SLIDES} corner="tl" badge="Спорт" />}>
        <p>Спорт должен быть рядом — тогда им действительно занимаются. Наш стандарт спортивных пространств:</p>
        <ul>
          <li>Только для жителей и без доплаты — входит в обслуживание дома.</li>
          <li>Зал рассчитан на число жителей: без очередей к тренажёрам.</li>
          <li>Оборудование на все группы мышц и разные виды тренировок.</li>
          <li>Залы внутри и площадки на улице дополняют друг друга.</li>
        </ul>
      </FeatureRow>

      <FeatureRow id="deti" title="Счастливое детство" media={<MiniSlider slides={KIDS_SLIDES} corner="tr" badge="Детям" />}>
        <p>Детские пространства мы проектируем вместе с педагогами и детскими психологами:</p>
        <ul>
          <li>Площадки для разных возрастов: малыши, дошкольники, школьники.</li>
          <li>Сценарии игры не заданы заранее — фантазии есть где развернуться.</li>
          <li>Зоны для активных игр чередуются с местами, где можно побыть одному.</li>
          <li>Безопасные покрытия и прозрачные ограждения: детей видно отовсюду.</li>
        </ul>
      </FeatureRow>

      <FeatureRow id="sosedi" title="Пространство для общения" mediaRight media={<MiniSlider slides={LOUNGE_SLIDES} corner="tl" badge="Лобби" />}>
        <p>
          В лобби и общественных зонах мы создаём «третье место» — между домом и работой. Здесь удобно:
        </p>
        <ul>
          <li>поработать или встретиться с партнёром;</li>
          <li>выпить кофе, пока дети в игровой;</li>
          <li>познакомиться с соседями и отметить праздник;</li>
          <li>заняться хобби в мастерской.</li>
        </ul>
      </FeatureRow>

      <div className="py-8 md:py-12">
        <WideSlider slides={WIDE_SLIDES} />
      </div>

      {/* Планировки */}
      <section id="planirovki" data-section="planirovki" className="scroll-mt-[130px] px-4 pt-12 text-center md:px-[8vw] md:pt-20">
        <LineReveal lines={['Хорошо устроенная жизнь']} className="text-[clamp(28px,4vw,56px)]" />
      </section>

      <FeatureRow title="Продуманные планировки" mediaRight media={<Photo src={P.living} alt="Кухня-гостиная в «Арча Хаус»" className="aspect-[4/3] rounded-bl-[clamp(40px,7vw,110px)]" />}>
        <p>
          Каждую планировку мы проверяем по десяткам параметров и дорабатываем, пока она не станет идеальной. Только
          после этого проектируем сам дом — а не наоборот.
        </p>
      </FeatureRow>

      <FeatureRow media={<Photo src={P.bedroom_1} alt="Спальня в «Ала-Тоо Резиденс»" className="aspect-[4/3] rounded-tr-[clamp(40px,7vw,110px)]" />}>
        <p>
          Люди живут по-разному, поэтому в каждом доме десятки вариантов квартир. Общее у них одно: нет пустых метров,
          мебель встаёт без компромиссов, места для хранения уже предусмотрены, у мастер-спальни — своя ванная, а
          общие и личные зоны разведены.
        </p>
      </FeatureRow>

      {/* Паркинг */}
      <VideoBanner
        id="parking"
        video={video}
        fullVideo={video}
        title={['Паркинг', 'как продолжение дома']}
        aside={<span className="font-display text-[clamp(80px,12vw,200px)] font-light leading-none text-white/90">XL</span>}
      />

      <FeatureRow title="Машина — без забот" mediaRight media={<MiniSlider slides={PARKING_SLIDES} corner="tl" />}>
        <p>В идеальном доме нет второстепенных мест. Паркинг мы проектируем так же внимательно, как лобби:</p>
        <ul>
          <li>Широкие проезды и увеличенные машино-места.</li>
          <li>Лифт из паркинга прямо на жилой этаж.</li>
          <li>Зарядки для электромобилей и места для мотоциклов.</li>
          <li>Понятная навигация, яркий свет и видеонаблюдение.</li>
          <li>Связь работает даже на нижних уровнях.</li>
          <li>Кладовые и тележки для разгрузки покупок.</li>
        </ul>
      </FeatureRow>

      <NextSection to="/projects" title="Портфолио проектов" />
    </div>
  )
}
