import './App.css';

type MenuItem = {
  name: string;
  description: string;
  price: string;
  tag: string;
};

type Feature = {
  title: string;
  text: string;
};

type GalleryItem = {
  title: string;
  caption: string;
  modifier: string;
};

type VisitDetail = {
  label: string;
  value: string;
};

const menuItems: MenuItem[] = [
  {
    name: 'Bloom Flat White',
    description: 'Двойной эспрессо, шелковистое молоко и ноты карамели.',
    price: '290 ₽',
    tag: 'Хит',
  },
  {
    name: 'Cold Brew Citrus',
    description: '18 часов настаивания, апельсиновая цедра и лёгкая кислинка.',
    price: '340 ₽',
    tag: 'Cold',
  },
  {
    name: 'Filter Ethiopia',
    description: 'Светлая обжарка, жасмин, бергамот и спелый персик.',
    price: '310 ₽',
    tag: 'V60',
  },
  {
    name: 'Pistachio Raf',
    description: 'Нежный раф на сливках с фисташковой пастой и морской солью.',
    price: '360 ₽',
    tag: 'Сезон',
  },
];

const features: Feature[] = [
  {
    title: 'Specialty зерно',
    text: 'Работаем с микролотами и обжариваем небольшими партиями каждую неделю.',
  },
  {
    title: 'Тихое пространство',
    text: 'Мягкий свет, быстрый Wi‑Fi, розетки у столов и удобные места для работы.',
  },
  {
    title: 'Своя кондитерская',
    text: 'Круассаны, тарталетки и сезонные десерты готовим утром перед открытием.',
  },
];

const galleryItems: GalleryItem[] = [
  {
    title: 'Slow bar',
    caption: 'Фильтр, V60 и аэропресс подбираем под настроение и вкус гостя.',
    modifier: 'gallery-card--bar',
  },
  {
    title: 'Уютный зал',
    caption: 'Дерево, растения, тёплый свет и спокойная музыка без лишнего шума.',
    modifier: 'gallery-card--space',
  },
  {
    title: 'Десерты дня',
    caption: 'Матча-чизкейк, миндальные круассаны и тарталетки с сезонными ягодами.',
    modifier: 'gallery-card--dessert',
  },
];

const visitDetails: VisitDetail[] = [
  { label: 'Адрес', value: 'Москва, Большая Никитская, 21' },
  { label: 'Время', value: 'Ежедневно 07:30–22:00' },
  { label: 'Телефон', value: '+7 999 123‑45‑67' },
];

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {note ? <p className="section-note">{note}</p> : null}
    </div>
  );
}

export function App() {
  return (
    <div className="site-shell">
      <header className="header" aria-label="Главная навигация">
        <a className="logo" href="#top" aria-label="Brew & Bloom">
          <span className="logo-mark">B</span>
          <span>Brew & Bloom</span>
        </a>
        <nav className="nav" aria-label="Разделы сайта">
          <a href="#about">О нас</a>
          <a href="#menu">Меню</a>
          <a href="#space">Атмосфера</a>
          <a href="#visit">Контакты</a>
        </nav>
        <a className="header-cta" href="tel:+79991234567">Позвонить</a>
      </header>

      <main id="top">
        <section className="hero section" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow">Specialty coffee • Moscow</p>
            <h1 id="hero-title">Кофейня для спокойных утр, встреч и хороших идей.</h1>
            <p className="hero-description">
              Brew & Bloom — камерное место с авторским кофе, свежей выпечкой и атмосферой,
              в которой хочется задержаться ещё на одну чашку.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#menu">Смотреть меню</a>
              <a className="button button-secondary" href="#visit">Как добраться</a>
            </div>
            <div className="stats" aria-label="Преимущества кофейни">
              <div>
                <strong>4.9</strong>
                <span>рейтинг гостей</span>
              </div>
              <div>
                <strong>07:30</strong>
                <span>открываемся</span>
              </div>
              <div>
                <strong>12+</strong>
                <span>сортов зерна</span>
              </div>
            </div>
          </div>

          <aside className="hero-card" aria-label="Атмосфера кофейни">
            <div className="hero-card-topline">
              <span>Reserve blend</span>
              <span>Fresh roast</span>
            </div>
            <div className="cup-illustration" aria-hidden="true">
              <span className="steam steam-one" />
              <span className="steam steam-two" />
              <span className="steam steam-three" />
              <div className="cup">
                <div className="coffee" />
              </div>
              <div className="saucer" />
            </div>
            <div className="hero-card-footer">
              <span>Сегодня в зерне</span>
              <strong>Colombia La Pradera</strong>
              <p>Слива, какао, тростниковый сахар</p>
            </div>
          </aside>
        </section>

        <section className="section" id="about" aria-labelledby="about-title">
          <SectionHeading
            eyebrow="Почему у нас хорошо"
            title="Всё, что нужно для идеальной кофейной паузы"
            note="Мы собрали кофе, десерты и пространство так, чтобы здесь было одинаково удобно работать, встречаться и отдыхать."
          />
          <div className="cards-grid">
            {features.map((feature) => (
              <article className="info-card" key={feature.title}>
                <span className="card-icon" aria-hidden="true">✦</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section menu-section" id="menu" aria-labelledby="menu-title">
          <div className="menu-intro">
            <SectionHeading
              eyebrow="Меню"
              title="Любимые напитки гостей"
              note="Цены указаны для среднего объёма. Любой напиток приготовим на альтернативном молоке."
            />
            <a className="button button-secondary" href="#visit">Забронировать стол</a>
          </div>

          <div className="menu-list" aria-label="Популярные позиции меню">
            {menuItems.map((item) => (
              <article className="menu-item" key={item.name}>
                <div>
                  <div className="menu-item-title">
                    <h3>{item.name}</h3>
                    <span>{item.tag}</span>
                  </div>
                  <p>{item.description}</p>
                </div>
                <strong>{item.price}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="space" aria-labelledby="space-title">
          <SectionHeading
            eyebrow="Атмосфера"
            title="Место, куда приятно возвращаться"
            note="Здесь можно начать день с фильтра, провести созвон, встретиться с друзьями или взять кофе с собой на прогулку."
          />
          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <figure className={`gallery-card ${item.modifier}`} key={item.title}>
                <div className="gallery-visual" aria-hidden="true">
                  <span />
                </div>
                <figcaption>
                  <strong>{item.title}</strong>
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section visit-section" id="visit" aria-labelledby="visit-title">
          <div className="visit-card">
            <div>
              <p className="eyebrow">Контакты</p>
              <h2 id="visit-title">Заглядывайте сегодня — мы уже греем кофемашину</h2>
              <p>
                Забронируем столик у окна, подскажем зерно домой или приготовим заказ с собой
                к вашему приходу.
              </p>
              <div className="contact-panel">
                <a className="button button-primary" href="tel:+79991234567">Позвонить</a>
                <a className="button button-secondary" href="mailto:hello@brewandbloom.cafe">Написать</a>
              </div>
            </div>

            <div className="visit-details" aria-label="Информация для посещения">
              {visitDetails.map((detail) => (
                <div key={detail.label}>
                  <span>{detail.label}</span>
                  <strong>{detail.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 Brew & Bloom</span>
        <span>Specialty coffee, bakery & calm space</span>
      </footer>
    </div>
  );
}
