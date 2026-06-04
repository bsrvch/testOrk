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

const gallery = [
  'Бариста готовит утренний эспрессо',
  'Уютный зал кофейни с растениями',
  'Авторский десерт и фильтр-кофе',
];

export function App() {
  return (
    <div className="site-shell">
      <header className="header" aria-label="Главная навигация">
        <a className="logo" href="#top" aria-label="Brew & Bloom">
          <span className="logo-mark">B</span>
          <span>Brew & Bloom</span>
        </a>
        <nav className="nav" aria-label="Разделы сайта">
          <a href="#menu">Меню</a>
          <a href="#about">О нас</a>
          <a href="#visit">Контакты</a>
        </nav>
        <a className="header-cta" href="#visit">Забронировать</a>
      </header>

      <main id="top">
        <section className="hero section">
          <div className="hero-content">
            <p className="eyebrow">Specialty coffee • Moscow</p>
            <h1>Кофейня для спокойных утр, встреч и хороших идей.</h1>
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

          <div className="hero-card" aria-label="Атмосфера кофейни">
            <div className="cup-illustration">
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
          </div>
        </section>

        <section className="section feature-grid" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <p className="eyebrow">Почему у нас хорошо</p>
            <h2 id="about-title">Всё, что нужно для идеальной кофейной паузы</h2>
          </div>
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
          <div className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">Меню</p>
              <h2 id="menu-title">Кофе, который хочется запомнить</h2>
            </div>
            <p className="section-note">Каждый напиток можно приготовить на растительном молоке.</p>
          </div>
          <div className="menu-list">
            {menuItems.map((item) => (
              <article className="menu-item" key={item.name}>
                <div>
                  <span className="badge">{item.tag}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
                <strong>{item.price}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="section gallery-section" aria-labelledby="gallery-title">
          <div className="section-heading">
            <p className="eyebrow">Атмосфера</p>
            <h2 id="gallery-title">Тёплый минимализм, живые растения и аромат свежего помола</h2>
          </div>
          <div className="gallery-grid">
            {gallery.map((caption, index) => (
              <figure className={`gallery-card gallery-card-${index + 1}`} key={caption}>
                <div className="gallery-art" aria-hidden="true" />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section visit-section" id="visit" aria-labelledby="visit-title">
          <div className="visit-card">
            <div>
              <p className="eyebrow">Ждём вас</p>
              <h2 id="visit-title">Приходите на Патриаршие или забронируйте столик</h2>
              <p>
                Москва, Малый Патриарший переулок, 8. Ежедневно с 07:30 до 22:00.
                Для брони напишите нам или позвоните — подготовим любимый стол у окна.
              </p>
            </div>
            <div className="contact-panel">
              <a className="button button-primary" href="tel:+74951234567">+7 495 123‑45‑67</a>
              <a className="button button-secondary" href="mailto:hello@brewbloom.ru">hello@brewbloom.ru</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
