import './App.css';

type NavigationItem = {
  label: string;
  href: string;
};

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
  href?: string;
};

const navigationItems: NavigationItem[] = [
  { label: 'О нас', href: '#about' },
  { label: 'Меню', href: '#menu' },
  { label: 'Атмосфера', href: '#space' },
  { label: 'Контакты', href: '#visit' },
];

const menuItems: MenuItem[] = [
  {
    name: 'Bloom Flat White',
    description: 'Двойной эспрессо, шелковистое молоко и мягкие ноты карамели.',
    price: '290 ₽',
    tag: 'Хит',
  },
  {
    name: 'Cold Brew Citrus',
    description: '18 часов настаивания, апельсиновая цедра и деликатная кислинка.',
    price: '340 ₽',
    tag: 'Cold',
  },
  {
    name: 'Filter Ethiopia',
    description: 'Светлая обжарка: жасмин, бергамот, спелый персик и чистое послевкусие.',
    price: '310 ₽',
    tag: 'V60',
  },
  {
    name: 'Pistachio Raf',
    description: 'Нежный раф на сливках с фисташковой пастой и щепоткой морской соли.',
    price: '360 ₽',
    tag: 'Сезон',
  },
];

const features: Feature[] = [
  {
    title: 'Specialty зерно',
    text: 'Работаем с микролотами, обжариваем небольшими партиями и подбираем рецепт под каждое зерно.',
  },
  {
    title: 'Тихое пространство',
    text: 'Мягкий свет, быстрый Wi‑Fi, розетки у столов и места, где удобно работать или разговаривать.',
  },
  {
    title: 'Своя кондитерская',
    text: 'Круассаны, тарталетки и сезонные десерты готовим утром — без полуфабрикатов и лишней сладости.',
  },
];

const galleryItems: GalleryItem[] = [
  {
    title: 'Slow bar',
    caption: 'Фильтр, V60 и аэропресс подбираем под настроение, зерно и вкус гостя.',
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
  { label: 'Телефон', value: '+7 999 123‑45‑67', href: 'tel:+79991234567' },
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
          {navigationItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-cta" href="tel:+79991234567">
          Позвонить
        </a>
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
              <a className="button button-primary" href="#menu">
                Смотреть меню
              </a>
              <a className="button button-secondary" href="#visit">
                Как добраться
              </a>
            </div>

            <dl className="stats" aria-label="Преимущества кофейни">
              <div>
                <dt>4.9</dt>
                <dd>рейтинг гостей</dd>
              </div>
              <div>
                <dt>07:30</dt>
                <dd>открываемся</dd>
              </div>
              <div>
                <dt>12+</dt>
                <dd>сортов зерна</dd>
              </div>
            </dl>
          </div>

          <aside className="hero-card" aria-label="Карточка фирменного напитка">
            <div className="hero-visual">
              <span className="steam steam-one" />
              <span className="steam steam-two" />
              <span className="cup">
                <span className="coffee" />
              </span>
            </div>
            <div className="hero-card-footer">
              <div>
                <span className="card-kicker">Напиток недели</span>
                <h3>Honey Oat Latte</h3>
                <p>Эспрессо на Бразилии, овсяное молоко, цветочный мёд и корица.</p>
              </div>
              <strong>330 ₽</strong>
            </div>
          </aside>
        </section>

        <section className="section about" id="about" aria-labelledby="about-title">
          <SectionHeading
            eyebrow="О кофейне"
            title="Мы делаем кофе понятным, вкусным и немного особенным."
            note="Каждая чашка — это точный рецепт, внимательный бариста и спокойный ритм места, куда приятно вернуться."
          />

          <div className="feature-grid">
            {features.map((feature) => (
              <article className="info-card" key={feature.title}>
                <span className="info-card-icon" aria-hidden="true" />
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section menu" id="menu" aria-labelledby="menu-title">
          <SectionHeading
            eyebrow="Меню"
            title="Кофе, который хочется пить медленно."
            note="Небольшое меню без случайных позиций: эспрессо‑классика, фильтр, cold brew и сезонные напитки."
          />

          <div className="menu-grid">
            {menuItems.map((item) => (
              <article className="menu-item" key={item.name}>
                <div className="menu-item-topline">
                  <span>{item.tag}</span>
                  <strong>{item.price}</strong>
                </div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section space" id="space" aria-labelledby="space-title">
          <SectionHeading
            eyebrow="Атмосфера"
            title="Тёплый интерьер, аромат свежей выпечки и место у окна."
          />

          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <figure className={`gallery-card ${item.modifier}`} key={item.title}>
                <div className="gallery-image" aria-hidden="true" />
                <figcaption>
                  <strong>{item.title}</strong>
                  <span>{item.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section visit" id="visit" aria-labelledby="visit-title">
          <div className="visit-card">
            <div>
              <p className="eyebrow">Ждём в гости</p>
              <h2 id="visit-title">Загляните за кофе сегодня.</h2>
              <p>
                Мы рядом с метро, открыты с раннего утра и всегда держим пару свободных столиков
                для тех, кто любит начинать день без спешки.
              </p>
            </div>

            <div className="visit-details">
              {visitDetails.map((detail) => (
                <div className="visit-detail" key={detail.label}>
                  <span>{detail.label}</span>
                  {detail.href ? <a href={detail.href}>{detail.value}</a> : <strong>{detail.value}</strong>}
                </div>
              ))}
            </div>

            <div className="contact-panel">
              <a className="button button-primary" href="tel:+79991234567">
                Забронировать стол
              </a>
              <a className="button button-secondary" href="https://maps.google.com" target="_blank" rel="noreferrer">
                Открыть карту
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2025 Brew & Bloom</span>
        <span>Specialty coffee, pastries & slow mornings</span>
      </footer>
    </div>
  );
}
