import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  BarChart3,
  BookOpen,
  CloudSun,
  Coins,
  Droplets,
  DollarSign,
  Edit3,
  Euro,
  Fuel,
  Gauge,
  Library,
  LogIn,
  Music,
  Navigation,
  Newspaper,
  Pause,
  Pencil,
  Play,
  Plus,
  Radio,
  Save,
  ShieldCheck,
  Thermometer,
  Trash2,
  Volume2,
  Wind,
  X
} from 'lucide-react';
import {
  apiResources,
  clearTokens,
  getCachedMarketQuotes,
  getCachedMarketQuotesUpdatedAt,
  getCachedMeasurements,
  getCachedNews,
  getCachedWeatherSummary,
  getCachedWeatherUpdatedAt,
  fetchMarketQuotes,
  fetchMeasurements,
  fetchNews,
  fetchWeatherSummary,
  getAccessToken,
  invalidatePageCache,
  login
} from './api';
import './styles.css';

const navItems = [
  { href: '#/', label: 'На главную' },
  { href: '#/instruments', label: 'Термометры/Манометры' },
  { href: '#/knowledge', label: 'База знаний' }
];

const divisions = ['УГОДТ', 'ОЗХ', 'УПВ'];
const territoryTypes = [
  { value: 'A', label: 'А' },
  { value: 'B', label: 'Б' },
  { value: 'C', label: 'В' },
  { value: 'D', label: 'Г' },
  { value: 'GENERAL', label: 'Общая' }
];

const radioStations = [
  { name: 'Радио 7 НСК', genre: 'radio 7', url: 'https://online2.gkvr.ru:8001/radio7_nsb_64.aac' },
  { name: 'Radio Record «Record»', genre: 'record', url: 'https://radiorecord.hostingradio.ru/rr_main96.aacp' },
  { name: 'Radio Record «Russian Mix»', genre: 'russian mix', url: 'https://radiorecord.hostingradio.ru/rus96.aacp' },
  { name: 'Radio Record «Rock»', genre: 'rock', url: 'https://radiorecord.hostingradio.ru/rock96.aacp' },
  { name: 'Radio Record «Big Hits»', genre: 'big hits', url: 'https://radiorecord.hostingradio.ru/bighits96.aacp' },
  { name: 'Radio Record «Рекорд 00-х»', genre: '00-х', url: 'https://radiorecord.hostingradio.ru/200096.aacp' },
  { name: 'Radio Record «Record 80-х»', genre: '80-х', url: 'https://radiorecord.hostingradio.ru/198096.aacp' },
  { name: 'Radio Record «Rap Hits»', genre: 'rap hits', url: 'https://radiorecord.hostingradio.ru/rap96.aacp' },
  { name: 'Radio Record «Rap Classics»', genre: 'rap classics', url: 'https://radiorecord.hostingradio.ru/rapclassics96.aacp' },
  { name: 'Radio Record «Lo-Fi»', genre: 'lo-fi', url: 'https://radiorecord.hostingradio.ru/lofi96.aacp' },
  { name: "Radio Record «70's Dance»", genre: "70's dance", url: 'https://radiorecord.hostingradio.ru/197096.aacp' },
  { name: 'Radio Record «Симфония FM»', genre: 'symphony', url: 'https://radiorecord.hostingradio.ru/symph96.aacp' },
  { name: 'Velvet Jazz', genre: 'jazz', url: 'http://152.53.229.53:8000/radio.mp3' },
  { name: "Auckland 80's", genre: "80's", url: 'https://servidor34.brlogic.com:7138/live' },
  { name: 'Wild 106.7', genre: 'hits', url: 'https://free.rcast.net/65311' }
];

const weather = {
  temperature: '-7 C',
  humidity: '76%',
  windSpeed: '5 м/с',
  windDirection: 'ЮЗ'
};

const markets = [
  { name: 'Доллар', value: '89.20 RUB', change: '+0.18' },
  { name: 'Евро', value: '96.70 RUB', change: '-0.12' },
  { name: 'Золото', value: '6 710 RUB/г', change: '+0.42' },
  { name: 'Brent', value: '82.40 USD/барр.', change: '+1.10' }
];

const thermometers = [
  {
    division: 'УГОДТ',
    place: 'Т-101, линия сырья',
    nextCheck: '2026-09-12',
    serial: 'TM-42819',
    scale: '-50...200',
    unit: 'C',
    note: 'После ТО проверить крепление гильзы'
  },
  {
    division: 'ОЗХ',
    place: 'Е-204, верх аппарата',
    nextCheck: '2026-11-03',
    serial: 'TM-77104',
    scale: '0...300',
    unit: 'C',
    note: 'Резервный прибор'
  },
  {
    division: 'УПВ',
    place: 'Водоблок, обратная линия',
    nextCheck: '2027-01-18',
    serial: 'TM-55201',
    scale: '-20...120',
    unit: 'C',
    note: 'Без замечаний'
  }
];

const manometers = [
  {
    division: 'УГОДТ',
    place: 'Н-301, нагнетание',
    nextCheck: '2026-08-28',
    serial: 'MN-91844',
    scale: '0...16',
    unit: 'кгс/см2',
    note: 'Контроль после вибродиагностики'
  },
  {
    division: 'ОЗХ',
    place: 'Ф-12, вход фильтра',
    nextCheck: '2026-10-09',
    serial: 'MN-62017',
    scale: '0...10',
    unit: 'МПа',
    note: 'Пломба целая'
  },
  {
    division: 'УПВ',
    place: 'Коллектор пара',
    nextCheck: '2026-12-22',
    serial: 'MN-10288',
    scale: '0...25',
    unit: 'кгс/см2',
    note: 'Требуется очистить стекло'
  }
];

const fallbackPositions = [
  { title: 'Т-101, линия сырья', brigade: 'Не назначена', type: 'для термометров' },
  { title: 'Н-301, нагнетание', brigade: 'Не назначена', type: 'для манометров' },
  { title: 'Коллектор пара', brigade: 'Не назначена', type: 'для манометров' },
  { title: 'Водоблок, обратная линия', brigade: 'Не назначена', type: 'для термометров' }
];

const knowledgeItems = [
  {
    type: 'Литература',
    title: 'Основы процессов нефтепереработки',
    topic: 'нефтехимия',
    description: 'Справочный материал по первичной переработке, ректификации и контролю режимов.'
  },
  {
    type: 'Видеоролик',
    title: 'Гидродинамика трубопроводных систем',
    topic: 'гидродинамика',
    description: 'Короткий курс по потерям давления, кавитации и режимам течения.'
  },
  {
    type: 'Литература',
    title: 'Промышленная безопасность аппаратов под давлением',
    topic: 'оборудование',
    description: 'Поверка, осмотры, типовые отклонения и действия оперативного персонала.'
  },
  {
    type: 'Видеоролик',
    title: 'Химическое равновесие и температура',
    topic: 'химия',
    description: 'Связь температуры, скорости реакции и технологических ограничений.'
  }
];

function useRoute() {
  const [route, setRoute] = React.useState(window.location.hash.slice(1) || '/');

  React.useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash.slice(1) || '/');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
}

function App() {
  const route = useRoute();
  const [token, setToken] = React.useState(getAccessToken());
  const isAuth = route === '/login';
  const isAllowed = Boolean(token);

  const handleLogin = async (credentials) => {
    await login(credentials);
    setToken(getAccessToken());
    window.location.hash = '/';
  };

  const handleLogout = () => {
    clearTokens();
    setToken(null);
    window.location.hash = '/login';
  };

  if (!isAllowed) {
    return (
      <div className="app-shell">
        <main className="auth-main">
          <LoginPage onLogin={handleLogin} />
        </main>
      </div>
    );
  }

  return (
    <div className="app-shell">
      {!isAuth && <Header route={route} onLogout={handleLogout} />}
      <main className={isAuth ? 'auth-main' : 'page-main'}>
        {route === '/login' && <LoginPage onLogin={handleLogin} />}
        {route === '/instruments' && <InstrumentsPage />}
        {route === '/positions' && <PositionsPage />}
        {route === '/assignments' && <AssignmentsPage />}
        {route === '/territories' && <TerritoriesPage />}
        {route === '/knowledge' && <KnowledgePage />}
        {(route === '/' ||
          !['/login', '/instruments', '/positions', '/assignments', '/territories', '/knowledge'].includes(route)) && (
          <HomePage />
        )}
      </main>
      {!isAuth && <Footer />}
      {!isAuth && <RadioPlayer />}
    </div>
  );
}

function Header({ route, onLogout }) {
  return (
    <header className="site-header">
      <a className="brand" href="#/">
        <ProjectLogo />
      </a>
      <nav className="main-nav" aria-label="Основная навигация">
        {navItems.map((item) => (
          <a className={route === item.href.slice(1) ? 'active' : ''} href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <button className="login-link" type="button" onClick={onLogout}>
        <LogIn size={18} />
        Выход
      </button>
    </header>
  );
}

function ProjectLogo() {
  return (
    <>
      <span className="logo-emoji" aria-hidden="true">⚗️</span>
      <span className="brand-text">
        <span>Операторская</span>
        <strong>Берлога</strong>
      </span>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="#/">
        <ProjectLogo />
      </a>
      <span>Знания. Опыт. Безопасность. Надежная работа каждый день.</span>
      <span>© 2026 Операторская берлога</span>
    </footer>
  );
}

function RadioPlayer() {
  const audioRef = React.useRef(null);
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [stationIndex, setStationIndex] = React.useState(0);
  const [volume, setVolume] = React.useState(0.35);
  const station = radioStations[stationIndex];

  React.useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  React.useEffect(() => {
    if (!audioRef.current || !isPlaying) {
      return;
    }

    audioRef.current.load();
    audioRef.current.play().catch(() => setIsPlaying(false));
  }, [stationIndex, isPlaying]);

  const togglePanel = () => {
    if (isOpen) {
      audioRef.current?.pause();
      setIsPlaying(false);
      setIsOpen(false);
      return;
    }

    setIsOpen(true);
  };

  const togglePlayback = () => {
    if (!audioRef.current) {
      return;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  };

  const selectStation = (event) => {
    setStationIndex(Number(event.target.value));
  };

  return (
    <div className={isOpen ? 'radio-widget open' : 'radio-widget'}>
      <audio ref={audioRef} src={station.url} preload="none" />
      <button className="radio-hotspot" type="button" onClick={togglePanel} aria-label="Открыть или выключить радио" />
      {isOpen && (
        <section className="radio-panel" aria-label="Радио">
          <div className="radio-title">
            <Radio size={18} />
            <div>
              <strong>Радио</strong>
              <span>{station.genre}</span>
            </div>
          </div>
          <label>
            <Music size={15} />
            <select value={stationIndex} onChange={selectStation}>
              {radioStations.map((item, index) => (
                <option value={index} key={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <div className="radio-controls">
            <button className="icon-button success" type="button" onClick={togglePlayback} title={isPlaying ? 'Пауза' : 'Пуск'}>
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <label className="volume-control">
              <Volume2 size={16} />
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(event) => setVolume(Number(event.target.value))}
              />
            </label>
          </div>
        </section>
      )}
    </div>
  );
}

function HomePage() {
  const cachedWeather = getCachedWeatherSummary();
  const cachedMarkets = getCachedMarketQuotes();
  const cachedWeatherUpdatedAt = getCachedWeatherUpdatedAt();
  const cachedMarketsUpdatedAt = getCachedMarketQuotesUpdatedAt();
  const cachedNews = getCachedNews();
  const cachedMeasurements = getCachedMeasurements();
  const [weatherSummary, setWeatherSummary] = React.useState(cachedWeather || weather);
  const [marketQuotes, setMarketQuotes] = React.useState(cachedMarkets || markets);
  const [newsItems, setNewsItems] = React.useState(cachedNews || []);
  const [verificationAlerts, setVerificationAlerts] = React.useState(getVerificationAlerts(cachedMeasurements));
  const [weatherUpdatedAt, setWeatherUpdatedAt] = React.useState(cachedWeatherUpdatedAt);
  const [marketsUpdatedAt, setMarketsUpdatedAt] = React.useState(cachedMarketsUpdatedAt);
  const [status, setStatus] = React.useState({
    loading: !cachedWeather || !cachedMarkets,
    error: ''
  });

  React.useEffect(() => {
    let ignore = false;

    Promise.allSettled([fetchWeatherSummary(), fetchMarketQuotes(), fetchNews(), fetchMeasurements()]).then(
      ([weatherResult, marketResult, newsResult, measurementsResult]) => {
      if (ignore) {
        return;
      }

      if (weatherResult.status === 'fulfilled') {
        setWeatherSummary(weatherResult.value);
        setWeatherUpdatedAt(getCachedWeatherUpdatedAt());
      }

      if (marketResult.status === 'fulfilled') {
        setMarketQuotes(marketResult.value);
        setMarketsUpdatedAt(getCachedMarketQuotesUpdatedAt());
      }

      if (newsResult.status === 'fulfilled') {
        setNewsItems(newsResult.value);
      }

      if (measurementsResult.status === 'fulfilled') {
        setVerificationAlerts(getVerificationAlerts(measurementsResult.value));
      }

      setStatus({
        loading: false,
        error:
          weatherResult.status === 'rejected' || marketResult.status === 'rejected'
            ? 'Часть внешних API недоступна, показаны резервные данные.'
            : ''
      });
      }
    );

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <>
      <ApiNotice status={status} loadingText="Загружаю погоду и котировки..." />
      <section className="weather-panel">
        <div className="panel-title">
          <span className="panel-title-emoji" aria-hidden="true">🌤️</span>
          <h2>Погода</h2>
          <span>п. Коченево</span>
        </div>
        <div className="dashboard-grid">
          <MetricCard icon="🌡️" label="Температура" value={weatherSummary.temperature} />
          <MetricCard icon="💧" label="Влажность" value={weatherSummary.humidity} />
          <MetricCard icon="💨" label="Скорость ветра" value={weatherSummary.windSpeed} />
          <MetricCard icon="🧭" label="Направление ветра" value={weatherSummary.windDirection} />
        </div>
        {weatherUpdatedAt && <p className="panel-updated">Обновлено: {formatUpdateTime(weatherUpdatedAt)}</p>}
      </section>

      <section className="content-grid">
        <div className="panel">
          <div className="panel-title">
            <span className="panel-title-emoji" aria-hidden="true">📊</span>
            <h2>Котировки</h2>
          </div>
          <div className="quote-list">
            {marketQuotes.map((item) => (
              <div className="quote-row" key={item.name}>
                <QuoteIcon name={item.name} />
                <span>{item.name}</span>
                <strong>{item.value}</strong>
                <em className={getQuoteClassName(item.change)}>{item.change}</em>
              </div>
            ))}
          </div>
          {marketsUpdatedAt && <p className="panel-updated">Обновлено: {formatUpdateTime(marketsUpdatedAt)}</p>}
        </div>

        {verificationAlerts.length > 0 && (
          <div className="panel verification-panel">
            <div className="panel-title">
              <ShieldCheck size={20} />
              <h2>Ближайшая поверка</h2>
            </div>
            <div className="verification-alerts">
              {verificationAlerts.map((item) => (
                <article className="verification-alert" key={`${item.kind}-${item.serial}-${item.place}`}>
                  <div>
                    <strong>{item.kind}: {item.place}</strong>
                    <span>{item.division} · {formatBrigadeLabel(item.brigade)}</span>
                  </div>
                  <em>{formatDateShort(item.nextCheck)} · {formatDaysLeft(item.daysLeft)}</em>
                </article>
              ))}
            </div>
          </div>
        )}

        {newsItems.length > 0 && (
          <div className="panel">
            <div className="panel-title">
              <span className="panel-title-emoji" aria-hidden="true">📰</span>
              <h2>Последние новости нефтехимии</h2>
            </div>
            <div className="news-list">
              {newsItems.slice(0, 3).map((item) => (
                <article className="news-item" key={`${item.source}-${item.title}`}>
                  <h3>
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noreferrer">
                        {item.title}
                      </a>
                    ) : (
                      item.title
                    )}
                  </h3>
                  <p>{[item.source, formatNewsDate(item.published_at)].filter(Boolean).join(' · ')}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}

function getVerificationAlerts(data) {
  if (!data) {
    return [];
  }

  return [
    ...(data.thermometers || []).map((item) => ({ ...item, kind: 'Термометр' })),
    ...(data.manometers || []).map((item) => ({ ...item, kind: 'Манометр' }))
  ]
    .map((item) => ({
      ...item,
      daysLeft: getDaysUntil(item.nextCheck)
    }))
    .filter((item) => item.daysLeft !== null && item.daysLeft <= 40)
    .sort((first, second) => first.daysLeft - second.daysLeft);
}

function getDaysUntil(value) {
  const date = parseIsoDate(value);

  if (!date) {
    return null;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((date.getTime() - today.getTime()) / 86400000);
}

function isVerificationSoon(value) {
  const daysLeft = getDaysUntil(value);
  return daysLeft !== null && daysLeft <= 40;
}

function formatDaysLeft(value) {
  if (value < 0) {
    return `просрочено ${Math.abs(value)} дн.`;
  }

  if (value === 0) {
    return 'сегодня';
  }

  return `${value} дн.`;
}

function formatUpdateTime(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}

function formatDateShort(value) {
  const date = parseIsoDate(value);

  if (!date) {
    return value || '';
  }

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = String(date.getFullYear()).slice(-2);
  return `${day}-${month}-${year}`;
}

function parseShortDate(value) {
  const match = String(value || '').trim().match(/^(\d{2})[.-](\d{2})[.-](\d{2})$/);

  if (!match) {
    return '';
  }

  const [, day, month, year] = match;
  const fullYear = Number(year) + 2000;
  const date = new Date(fullYear, Number(month) - 1, Number(day));

  if (date.getFullYear() !== fullYear || date.getMonth() !== Number(month) - 1 || date.getDate() !== Number(day)) {
    return '';
  }

  return `${fullYear}-${month}-${day}`;
}

function parseIsoDate(value) {
  const match = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (!match) {
    return null;
  }

  const [, year, month, day] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  date.setHours(0, 0, 0, 0);
  return date;
}

function formatBrigadeLabel(value) {
  return value === 'Общая' ? 'Общая' : `Бригада ${value}`;
}

function formatNewsDate(value) {
  if (!value) {
    return '';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}

function QuoteIcon({ name }) {
  const icons = {
    Доллар: '💵',
    Евро: '💶',
    Золото: '🪙',
    Brent: '🛢️'
  };

  return <div className="quote-icon" aria-hidden="true">{icons[name] || '📈'}</div>;
}

function getQuoteClassName(change) {
  if (change === 'API') {
    return 'neutral';
  }

  return change.startsWith('+') ? 'positive' : 'negative';
}

function MetricCard({ icon, label, value }) {
  return (
    <article className="metric-card">
      <div className="metric-icon">{icon}</div>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

function InstrumentsPage() {
  const cachedData = getCachedMeasurements();
  const [data, setData] = React.useState({
    divisions: cachedData?.divisions || divisions,
    directories: cachedData?.directories || { subdivisions: [], territories: [], brigades: [], assignments: [] },
    thermometers: cachedData?.thermometers || thermometers,
    manometers: cachedData?.manometers || manometers,
    positions: cachedData?.positions || fallbackPositions
  });
  const [division, setDivision] = React.useState(cachedData?.divisions?.[0] || divisions[0]);
  const [kind, setKind] = React.useState('thermometers');
  const [status, setStatus] = React.useState({ loading: !cachedData, error: '' });

  React.useEffect(() => {
    let ignore = false;

    fetchMeasurements()
      .then((nextData) => {
        if (ignore) {
          return;
        }

        if (nextData.divisions.length > 0) {
          setData(nextData);
          setDivision(nextData.divisions[0]);
        }

        setStatus({ loading: false, error: '' });
      })
      .catch((error) => {
        if (!ignore) {
          setStatus({ loading: false, error: 'Backend недоступен, показаны резервные данные.' });
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  const rows = (kind === 'thermometers' ? thermometers : manometers).filter((row) => row.division === division);
  const apiRows = (kind === 'thermometers' ? data.thermometers : data.manometers).filter(
    (row) => row.division === division
  );
  const visibleRows = apiRows.length > 0 ? apiRows : rows;
  const title = kind === 'thermometers' ? 'Термометры' : 'Манометры';
  const currentSubdivision =
    data.directories.subdivisions.find((item) => item.name === division) ||
    data.positions.find((position) => position.division === division);

  const refreshMeasurements = async () => {
    invalidatePageCache();
    const nextData = await fetchMeasurements();
    setData(nextData);

    if (nextData.divisions.length > 0 && !nextData.divisions.includes(division)) {
      setDivision(nextData.divisions[0]);
    }
  };

  const handleUpdateInstrument = async (row, draft) => {
    const resource = kind === 'thermometers' ? apiResources.thermometers : apiResources.manometers;
    await resource.update(row.id, {
      position: Number(draft.positionId),
      subdivision: Number(row.subdivisionId),
      next_verification_date: draft.nextCheck,
      serial_number: draft.serial,
      scale: draft.scale,
      unit: draft.unit,
      notes: draft.note,
      is_working: row.isWorking,
      author: row.author
    });
    await refreshMeasurements();
  };

  const handleCreateInstrument = async (draft) => {
    const resource = kind === 'thermometers' ? apiResources.thermometers : apiResources.manometers;
    const position = data.positions.find((item) => Number(item.id) === Number(draft.positionId));

    await resource.create({
      position: Number(draft.positionId),
      subdivision: Number(position?.subdivisionId || currentSubdivision?.id),
      next_verification_date: draft.nextCheck,
      serial_number: draft.serial,
      scale: draft.scale,
      unit: draft.unit,
      notes: draft.note,
      is_working: true,
      author: position?.author || currentSubdivision?.author
    });
    await refreshMeasurements();
  };

  const handleDeleteInstrument = async (row) => {
    const resource = kind === 'thermometers' ? apiResources.thermometers : apiResources.manometers;
    await resource.destroy(row.id);
    await refreshMeasurements();
  };

  return (
    <>
      <section className="page-heading">
        <div>
          <p className="eyebrow">Метрологический учет</p>
          <h1>Термометры и манометры</h1>
        </div>
        <a className="action-link" href="#/positions">
          <Edit3 size={18} />
          Позиции
        </a>
      </section>

      <section className="toolbar">
        <div className="control-group" aria-label="Подразделение">
          {data.divisions.map((item) => (
            <button className={division === item ? 'selected' : ''} onClick={() => setDivision(item)} key={item}>
              {item}
            </button>
          ))}
        </div>
        <div className="control-group" aria-label="Тип прибора">
          <button className={kind === 'thermometers' ? 'selected' : ''} onClick={() => setKind('thermometers')}>
            <Thermometer size={17} />
            Термометры
          </button>
          <button className={kind === 'manometers' ? 'selected' : ''} onClick={() => setKind('manometers')}>
            <Gauge size={17} />
            Манометры
          </button>
        </div>
      </section>

      <ApiNotice status={status} />
      <InstrumentTable
        kind={kind}
        title={`${title}: ${division}`}
        rows={visibleRows}
        positions={data.positions}
        subdivisionId={currentSubdivision?.id || currentSubdivision?.subdivisionId}
        onCreate={handleCreateInstrument}
        onUpdate={handleUpdateInstrument}
        onDelete={handleDeleteInstrument}
      />
    </>
  );
}

function InstrumentTable({ kind, title, rows, positions, subdivisionId, onCreate, onUpdate, onDelete }) {
  const [editingId, setEditingId] = React.useState(null);
  const [creating, setCreating] = React.useState(false);
  const [draft, setDraft] = React.useState({});
  const [pendingId, setPendingId] = React.useState(null);
  const deviceType = kind === 'thermometers' ? 'для термометров' : 'для манометров';

  const getPositionsForRow = (row) => {
    const filteredPositions = positions.filter(
      (position) => position.type === deviceType && Number(position.subdivisionId) === Number(row.subdivisionId)
    );

    if (row.positionId && !filteredPositions.some((position) => Number(position.id) === Number(row.positionId))) {
      return [{ id: row.positionId, title: row.place }, ...filteredPositions];
    }

    return filteredPositions;
  };

  const getPositionsForCreate = () =>
    positions.filter((position) => position.type === deviceType && Number(position.subdivisionId) === Number(subdivisionId));

  const startCreate = () => {
    const availablePositions = getPositionsForCreate();

    if (availablePositions.length === 0) {
      window.alert('Для выбранного подразделения нет позиций установки этого типа.');
      return;
    }

    setEditingId(null);
    setCreating(true);
    setDraft({
      positionId: availablePositions[0].id,
      nextCheck: new Date().toISOString().slice(0, 10),
      nextCheckText: formatDateShort(new Date().toISOString().slice(0, 10)),
      serial: '',
      scale: '',
      unit: kind === 'thermometers' ? 'C' : 'МПа',
      note: ''
    });
  };

  const startEdit = (row) => {
    setCreating(false);
    setEditingId(row.id);
    setDraft({
      positionId: row.positionId,
      nextCheck: row.nextCheck,
      nextCheckText: formatDateShort(row.nextCheck),
      serial: row.serial,
      scale: row.scale,
      unit: row.unit,
      note: row.note
    });
  };

  const updateDraft = (field, value) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const updateDateDraft = (value) => {
    const parsedDate = parseShortDate(value);
    setDraft((current) => ({
      ...current,
      nextCheckText: value,
      nextCheck: parsedDate || current.nextCheck
    }));
  };

  const normalizeDateDraft = () => {
    setDraft((current) => {
      const parsedDate = parseShortDate(current.nextCheckText);

      if (!parsedDate) {
        return current;
      }

      return {
        ...current,
        nextCheck: parsedDate,
        nextCheckText: formatDateShort(parsedDate)
      };
    });
  };

  const saveCreate = async () => {
    setPendingId('create');

    try {
      await onCreate(draft);
      setCreating(false);
      setDraft({});
    } catch (error) {
      window.alert('Не удалось создать прибор. Проверь поля и доступ к backend.');
    } finally {
      setPendingId(null);
    }
  };

  const saveEdit = async (row) => {
    setPendingId(row.id);

    try {
      await onUpdate(row, draft);
      setEditingId(null);
      setDraft({});
    } catch (error) {
      window.alert('Не удалось сохранить изменения. Проверь поля и доступ к backend.');
    } finally {
      setPendingId(null);
    }
  };

  const deleteRow = async (row) => {
    if (!window.confirm(`Удалить прибор ${row.serial}?`)) {
      return;
    }

    setPendingId(row.id);

    try {
      await onDelete(row);
    } catch (error) {
      window.alert('Не удалось удалить прибор. Проверь доступ к backend.');
    } finally {
      setPendingId(null);
    }
  };

  return (
    <section className="table-section">
      <div className="section-title-row">
        <h2>{title}</h2>
        <button className="action-link compact" type="button" onClick={startCreate}>
          <Plus size={16} />
          {kind === 'thermometers' ? 'Создать термометр' : 'Создать манометр'}
        </button>
      </div>
      <div className="table-wrap">
        <table className="instrument-table">
          <thead>
            <tr>
              <th>Место установки</th>
              <th>Бригада</th>
              <th>Дата следующей поверки</th>
              <th>Заводской номер</th>
              <th>Шкала</th>
              <th>Ед. измерения</th>
              <th>Примечания</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {creating && (
              <tr>
                <td>
                  <select value={draft.positionId} onChange={(event) => updateDraft('positionId', event.target.value)}>
                    {getPositionsForCreate().map((position) => (
                      <option value={position.id} key={position.id}>
                        {position.title}
                      </option>
                    ))}
                  </select>
                </td>
                <td>{getPositionsForCreate().find((position) => Number(position.id) === Number(draft.positionId))?.brigade || 'Не назначена'}</td>
                <td className={isVerificationSoon(draft.nextCheck) ? 'verification-cell urgent' : 'verification-cell'}>
                  <input
                    className="date-input"
                    value={draft.nextCheckText}
                    onChange={(event) => updateDateDraft(event.target.value)}
                    onBlur={normalizeDateDraft}
                    placeholder="дд-мм-гг"
                    inputMode="numeric"
                  />
                </td>
                <td>
                  <input value={draft.serial} onChange={(event) => updateDraft('serial', event.target.value)} />
                </td>
                <td>
                  <input value={draft.scale} onChange={(event) => updateDraft('scale', event.target.value)} />
                </td>
                <td>
                  <input value={draft.unit} onChange={(event) => updateDraft('unit', event.target.value)} />
                </td>
                <td>
                  <input value={draft.note} onChange={(event) => updateDraft('note', event.target.value)} />
                </td>
                <td>
                  <div className="row-actions">
                    <button
                      className="icon-button success"
                      type="button"
                      onClick={saveCreate}
                      disabled={pendingId === 'create'}
                      title="Создать"
                    >
                      <Save size={16} />
                    </button>
                    <button
                      className="icon-button"
                      type="button"
                      onClick={() => setCreating(false)}
                      disabled={pendingId === 'create'}
                      title="Отменить"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            )}
            {rows.map((row) => {
              const availablePositions = getPositionsForRow(row);

              return (
                <tr key={row.serial}>
                  <td>
                    {editingId === row.id ? (
                      <select value={draft.positionId} onChange={(event) => updateDraft('positionId', event.target.value)}>
                        {availablePositions.map((position) => (
                          <option value={position.id} key={position.id}>
                            {position.title}
                          </option>
                        ))}
                      </select>
                    ) : (
                      row.place
                    )}
                  </td>
                  <td>
                    {editingId === row.id
                      ? availablePositions.find((position) => Number(position.id) === Number(draft.positionId))?.brigade ||
                        row.brigade ||
                        'Не назначена'
                      : row.brigade || 'Не назначена'}
                  </td>
                  <td className={isVerificationSoon(editingId === row.id ? draft.nextCheck : row.nextCheck) ? 'verification-cell urgent' : 'verification-cell'}>
                    {editingId === row.id ? (
                      <input
                        className="date-input"
                        value={draft.nextCheckText}
                        onChange={(event) => updateDateDraft(event.target.value)}
                        onBlur={normalizeDateDraft}
                        placeholder="дд-мм-гг"
                        inputMode="numeric"
                      />
                    ) : (
                      formatDateShort(row.nextCheck)
                    )}
                  </td>
                  <td>
                    {editingId === row.id ? (
                      <input value={draft.serial} onChange={(event) => updateDraft('serial', event.target.value)} />
                    ) : (
                      row.serial
                    )}
                  </td>
                  <td>
                    {editingId === row.id ? (
                      <input value={draft.scale} onChange={(event) => updateDraft('scale', event.target.value)} />
                    ) : (
                      row.scale
                    )}
                  </td>
                  <td>
                    {editingId === row.id ? (
                      <input value={draft.unit} onChange={(event) => updateDraft('unit', event.target.value)} />
                    ) : (
                      row.unit
                    )}
                  </td>
                  <td>
                    {editingId === row.id ? (
                      <input value={draft.note} onChange={(event) => updateDraft('note', event.target.value)} />
                    ) : (
                      row.note
                    )}
                  </td>
                  <td>
                    <div className="row-actions">
                      {editingId === row.id ? (
                        <>
                          <button
                            className="icon-button success"
                            type="button"
                            onClick={() => saveEdit(row)}
                            disabled={pendingId === row.id}
                            title="Сохранить"
                          >
                            <Save size={16} />
                          </button>
                          <button
                            className="icon-button"
                            type="button"
                            onClick={() => setEditingId(null)}
                            disabled={pendingId === row.id}
                            title="Отменить"
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="icon-button"
                            type="button"
                            onClick={() => startEdit(row)}
                            disabled={!row.id || pendingId === row.id}
                            title="Редактировать"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            className="icon-button danger"
                            type="button"
                            onClick={() => deleteRow(row)}
                            disabled={!row.id || pendingId === row.id}
                            title="Удалить"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function PositionsPage() {
  const cachedData = getCachedMeasurements();
  const [data, setData] = React.useState({
    rows: cachedData?.positions || fallbackPositions,
    directories: cachedData?.directories || { subdivisions: [], territories: [], brigades: [], assignments: [] }
  });
  const [division, setDivision] = React.useState(cachedData?.divisions?.[0] || divisions[0]);
  const [kind, setKind] = React.useState('thermometers');
  const [editingId, setEditingId] = React.useState(null);
  const [creating, setCreating] = React.useState(false);
  const [draft, setDraft] = React.useState({});
  const [pendingId, setPendingId] = React.useState(null);
  const [status, setStatus] = React.useState({ loading: !cachedData, error: '' });

  React.useEffect(() => {
    let ignore = false;

    fetchMeasurements()
      .then((nextData) => {
        if (!ignore) {
          setData({ rows: nextData.positions, directories: nextData.directories });
          setDivision((current) =>
            nextData.divisions.length > 0 && !nextData.divisions.includes(current) ? nextData.divisions[0] : current
          );
          setStatus({ loading: false, error: '' });
        }
      })
      .catch((error) => {
        if (!ignore) {
          setStatus({ loading: false, error: 'Backend недоступен, показаны резервные данные.' });
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  const refreshPositions = async () => {
    invalidatePageCache();
    const nextData = await fetchMeasurements();
    setData({ rows: nextData.positions, directories: nextData.directories });
  };

  const divisionOptions =
    data.directories.subdivisions.length > 0 ? data.directories.subdivisions.map((item) => item.name) : divisions;
  const selectedSubdivision = data.directories.subdivisions.find((item) => item.name === division);
  const positionType = kind === 'thermometers' ? 'для термометров' : 'для манометров';
  const positionDeviceType = kind === 'thermometers' ? 'thermometer' : 'manometer';
  const visibleRows = data.rows.filter((row) => {
    const divisionMatches = selectedSubdivision
      ? Number(row.subdivisionId) === Number(selectedSubdivision.id)
      : !row.division || row.division === division;

    return divisionMatches && row.type === positionType;
  });

  const selectDivision = (value) => {
    setDivision(value);
    setCreating(false);
    setEditingId(null);
  };

  const selectKind = (value) => {
    setKind(value);
    setCreating(false);
    setEditingId(null);
  };

  const getTerritoriesForSubdivision = (subdivisionId) =>
    data.directories.territories.filter((territory) => Number(territory.subdivisionId) === Number(subdivisionId));
  const getBrigadeForTerritory = (territoryId) => {
    const assignment = data.directories.assignments.find((item) => Number(item.territoryId) === Number(territoryId));
    return assignment?.brigade || 'Не назначена';
  };

  const updateDraft = (field, value) => {
    setDraft((current) => {
      if (field !== 'subdivisionId') {
        return { ...current, [field]: value };
      }

      const territories = getTerritoriesForSubdivision(value);
      return {
        ...current,
        subdivisionId: value,
        territoryId: territories[0]?.id || ''
      };
    });
  };

  const startCreate = () => {
    const subdivision = selectedSubdivision || data.directories.subdivisions[0];

    if (!subdivision) {
      window.alert('Сначала нужны подразделения и территории из backend.');
      return;
    }

    const territory = getTerritoriesForSubdivision(subdivision.id)[0];

    setEditingId(null);
    setCreating(true);
    setDraft({
      title: '',
      subdivisionId: subdivision.id,
      territoryId: territory?.id || '',
      deviceType: positionDeviceType
    });
  };

  const startEdit = (row) => {
    setCreating(false);
    setEditingId(row.id);
    setDraft({
      title: row.title,
      subdivisionId: row.subdivisionId,
      territoryId: row.territoryId,
      deviceType: row.type === 'для термометров' ? 'thermometer' : 'manometer'
    });
  };

  const buildPositionPayload = (sourceRow = {}) => {
    const subdivision = data.directories.subdivisions.find((item) => Number(item.id) === Number(draft.subdivisionId));
    const territory = data.directories.territories.find((item) => Number(item.id) === Number(draft.territoryId));

    return {
      name: draft.title,
      subdivision: Number(draft.subdivisionId),
      territory: Number(draft.territoryId),
      device_type: draft.deviceType,
      author: sourceRow.author || subdivision?.author || territory?.author
    };
  };

  const saveCreate = async () => {
    setPendingId('create');

    try {
      await apiResources.positions.create(buildPositionPayload());
      setCreating(false);
      setDraft({});
      await refreshPositions();
    } catch (error) {
      window.alert('Не удалось создать позицию. Проверь поля и доступ к backend.');
    } finally {
      setPendingId(null);
    }
  };

  const saveEdit = async (row) => {
    setPendingId(row.id);

    try {
      await apiResources.positions.update(row.id, buildPositionPayload(row));
      setEditingId(null);
      setDraft({});
      await refreshPositions();
    } catch (error) {
      window.alert('Не удалось сохранить позицию. Проверь поля и доступ к backend.');
    } finally {
      setPendingId(null);
    }
  };

  const deleteRow = async (row) => {
    if (!window.confirm(`Удалить позицию ${row.title}?`)) {
      return;
    }

    setPendingId(row.id);

    try {
      await apiResources.positions.destroy(row.id);
      await refreshPositions();
    } catch (error) {
      window.alert('Не удалось удалить позицию. Возможно, к ней привязаны приборы.');
    } finally {
      setPendingId(null);
    }
  };

  const renderPositionInputs = (row) => {
    const territoryOptions = getTerritoriesForSubdivision(draft.subdivisionId);

    return (
      <>
        <td>
          <input value={draft.title} onChange={(event) => updateDraft('title', event.target.value)} />
        </td>
        <td>
          <select value={draft.territoryId} onChange={(event) => updateDraft('territoryId', event.target.value)}>
            {territoryOptions.map((territory) => (
              <option value={territory.id} key={territory.id}>
                {territory.name}
              </option>
            ))}
          </select>
        </td>
        <td>{getBrigadeForTerritory(draft.territoryId) || row?.brigade || 'Не назначена'}</td>
        <td>
          <select value={draft.deviceType} onChange={(event) => updateDraft('deviceType', event.target.value)}>
            <option value="manometer">для манометров</option>
            <option value="thermometer">для термометров</option>
          </select>
        </td>
      </>
    );
  };

  return (
    <>
      <section className="page-heading">
        <div>
          <p className="eyebrow">Редактирование перечня</p>
          <h1>Позиции</h1>
        </div>
        <div className="heading-actions">
          <a className="action-link" href="#/territories">
            Территории
          </a>
          <a className="action-link" href="#/assignments">
            Назначения бригад
          </a>
          <a className="action-link" href="#/instruments">
            Назад к приборам
          </a>
        </div>
      </section>

      <ApiNotice status={status} />
      <section className="toolbar">
        <div className="control-group" aria-label="Подразделение">
          {divisionOptions.map((item) => (
            <button className={division === item ? 'selected' : ''} onClick={() => selectDivision(item)} key={item}>
              {item}
            </button>
          ))}
        </div>
        <div className="control-group" aria-label="Тип позиции">
          <button className={kind === 'thermometers' ? 'selected' : ''} onClick={() => selectKind('thermometers')}>
            <Thermometer size={17} />
            Термометры
          </button>
          <button className={kind === 'manometers' ? 'selected' : ''} onClick={() => selectKind('manometers')}>
            <Gauge size={17} />
            Манометры
          </button>
        </div>
      </section>
      <section className="table-section">
        <div className="section-title-row">
          <h2>Позиции установки: {division}</h2>
          <button className="action-link compact" type="button" onClick={startCreate}>
            <Plus size={16} />
            Создать позицию
          </button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Название</th>
                <th>Территория</th>
                <th>Бригада</th>
                <th>Назначение</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {creating && (
                <tr>
                  {renderPositionInputs()}
                  <td>
                    <div className="row-actions">
                      <button
                        className="icon-button success"
                        type="button"
                        onClick={saveCreate}
                        disabled={pendingId === 'create'}
                        title="Создать"
                      >
                        <Save size={16} />
                      </button>
                      <button
                        className="icon-button"
                        type="button"
                        onClick={() => setCreating(false)}
                        disabled={pendingId === 'create'}
                        title="Отменить"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )}
              {visibleRows.map((row) => (
                <tr key={row.id || row.title}>
                  {editingId === row.id ? (
                    renderPositionInputs(row)
                  ) : (
                    <>
                      <td>{row.title}</td>
                      <td>{row.territory || 'Н/Д'}</td>
                      <td>{row.brigade || 'Не назначена'}</td>
                      <td>{row.type}</td>
                    </>
                  )}
                  <td>
                    <div className="row-actions">
                      {editingId === row.id ? (
                        <>
                          <button
                            className="icon-button success"
                            type="button"
                            onClick={() => saveEdit(row)}
                            disabled={pendingId === row.id}
                            title="Сохранить"
                          >
                            <Save size={16} />
                          </button>
                          <button
                            className="icon-button"
                            type="button"
                            onClick={() => setEditingId(null)}
                            disabled={pendingId === row.id}
                            title="Отменить"
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="icon-button"
                            type="button"
                            onClick={() => startEdit(row)}
                            disabled={!row.id || pendingId === row.id}
                            title="Редактировать"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            className="icon-button danger"
                            type="button"
                            onClick={() => deleteRow(row)}
                            disabled={!row.id || pendingId === row.id}
                            title="Удалить"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function TerritoriesPage() {
  const cachedData = getCachedMeasurements();
  const [data, setData] = React.useState({
    territories: cachedData?.directories?.territories || [],
    directories: cachedData?.directories || { subdivisions: [], territories: [], brigades: [], assignments: [] }
  });
  const [division, setDivision] = React.useState(cachedData?.divisions?.[0] || divisions[0]);
  const [editingId, setEditingId] = React.useState(null);
  const [creating, setCreating] = React.useState(false);
  const [draft, setDraft] = React.useState({});
  const [pendingId, setPendingId] = React.useState(null);
  const [status, setStatus] = React.useState({ loading: !cachedData, error: '' });

  React.useEffect(() => {
    let ignore = false;

    fetchMeasurements()
      .then((nextData) => {
        if (!ignore) {
          setData({
            territories: nextData.directories.territories,
            directories: nextData.directories
          });
          setDivision((current) =>
            nextData.divisions.length > 0 && !nextData.divisions.includes(current) ? nextData.divisions[0] : current
          );
          setStatus({ loading: false, error: '' });
        }
      })
      .catch((error) => {
        if (!ignore) {
          setStatus({ loading: false, error: 'Backend недоступен, показаны резервные данные.' });
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  const refreshTerritories = async () => {
    invalidatePageCache();
    const nextData = await fetchMeasurements();
    setData({
      territories: nextData.directories.territories,
      directories: nextData.directories
    });
  };

  const divisionOptions =
    data.directories.subdivisions.length > 0 ? data.directories.subdivisions.map((item) => item.name) : divisions;
  const selectedSubdivision = data.directories.subdivisions.find((item) => item.name === division);
  const visibleTerritories = data.territories.filter((row) =>
    selectedSubdivision ? Number(row.subdivisionId) === Number(selectedSubdivision.id) : row.subdivision === division
  );

  const selectDivision = (value) => {
    setDivision(value);
    setCreating(false);
    setEditingId(null);
  };

  const updateDraft = (field, value) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const startCreate = () => {
    if (!selectedSubdivision) {
      window.alert('Сначала нужны подразделения из backend.');
      return;
    }

    setEditingId(null);
    setCreating(true);
    setDraft({
      name: '',
      territoryType: 'A',
      subdivisionId: selectedSubdivision.id
    });
  };

  const startEdit = (row) => {
    setCreating(false);
    setEditingId(row.id);
    setDraft({
      name: row.name,
      territoryType: row.territoryType,
      subdivisionId: row.subdivisionId
    });
  };

  const buildTerritoryPayload = (sourceRow = {}) => {
    const subdivision = data.directories.subdivisions.find((item) => Number(item.id) === Number(draft.subdivisionId));

    return {
      name: draft.name,
      territory_type: draft.territoryType,
      subdivision: Number(draft.subdivisionId),
      author: sourceRow.author || subdivision?.author
    };
  };

  const saveCreate = async () => {
    setPendingId('create');

    try {
      await apiResources.territories.create(buildTerritoryPayload());
      setCreating(false);
      setDraft({});
      await refreshTerritories();
    } catch (error) {
      window.alert('Не удалось создать территорию. Проверь поля и доступ к backend.');
    } finally {
      setPendingId(null);
    }
  };

  const saveEdit = async (row) => {
    setPendingId(row.id);

    try {
      await apiResources.territories.update(row.id, buildTerritoryPayload(row));
      setEditingId(null);
      setDraft({});
      await refreshTerritories();
    } catch (error) {
      window.alert('Не удалось сохранить территорию.');
    } finally {
      setPendingId(null);
    }
  };

  const deleteRow = async (row) => {
    if (!window.confirm(`Удалить территорию ${row.name}?`)) {
      return;
    }

    setPendingId(row.id);

    try {
      await apiResources.territories.destroy(row.id);
      await refreshTerritories();
    } catch (error) {
      window.alert('Не удалось удалить территорию. Возможно, к ней привязаны позиции или назначения.');
    } finally {
      setPendingId(null);
    }
  };

  const renderTerritoryInputs = () => (
    <>
      <td>
        <input value={draft.name} onChange={(event) => updateDraft('name', event.target.value)} />
      </td>
      <td>
        <select value={draft.territoryType} onChange={(event) => updateDraft('territoryType', event.target.value)}>
          {territoryTypes.map((type) => (
            <option value={type.value} key={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </td>
    </>
  );

  return (
    <>
      <section className="page-heading">
        <div>
          <p className="eyebrow">Справочник территорий</p>
          <h1>Территории</h1>
        </div>
        <a className="action-link" href="#/positions">
          Назад к позициям
        </a>
      </section>

      <ApiNotice status={status} />
      <section className="toolbar">
        <div className="control-group" aria-label="Подразделение">
          {divisionOptions.map((item) => (
            <button className={division === item ? 'selected' : ''} onClick={() => selectDivision(item)} key={item}>
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="table-section">
        <div className="section-title-row">
          <h2>Территории: {division}</h2>
          <button className="action-link compact" type="button" onClick={startCreate}>
            <Plus size={16} />
            Создать территорию
          </button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Название</th>
                <th>Группа</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {creating && (
                <tr>
                  {renderTerritoryInputs()}
                  <td>
                    <div className="row-actions">
                      <button
                        className="icon-button success"
                        type="button"
                        onClick={saveCreate}
                        disabled={pendingId === 'create'}
                        title="Создать"
                      >
                        <Save size={16} />
                      </button>
                      <button
                        className="icon-button"
                        type="button"
                        onClick={() => setCreating(false)}
                        disabled={pendingId === 'create'}
                        title="Отменить"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )}
              {visibleTerritories.map((row) => (
                <tr key={row.id}>
                  {editingId === row.id ? (
                    renderTerritoryInputs()
                  ) : (
                    <>
                      <td>{row.name}</td>
                      <td>{row.group}</td>
                    </>
                  )}
                  <td>
                    <div className="row-actions">
                      {editingId === row.id ? (
                        <>
                          <button
                            className="icon-button success"
                            type="button"
                            onClick={() => saveEdit(row)}
                            disabled={pendingId === row.id}
                            title="Сохранить"
                          >
                            <Save size={16} />
                          </button>
                          <button
                            className="icon-button"
                            type="button"
                            onClick={() => setEditingId(null)}
                            disabled={pendingId === row.id}
                            title="Отменить"
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="icon-button"
                            type="button"
                            onClick={() => startEdit(row)}
                            disabled={pendingId === row.id}
                            title="Редактировать"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            className="icon-button danger"
                            type="button"
                            onClick={() => deleteRow(row)}
                            disabled={pendingId === row.id}
                            title="Удалить"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function AssignmentsPage() {
  const cachedData = getCachedMeasurements();
  const [data, setData] = React.useState({
    assignments: cachedData?.directories?.assignments || [],
    directories: cachedData?.directories || { subdivisions: [], territories: [], brigades: [], assignments: [] }
  });
  const [division, setDivision] = React.useState(cachedData?.divisions?.[0] || divisions[0]);
  const [editingId, setEditingId] = React.useState(null);
  const [creating, setCreating] = React.useState(false);
  const [draft, setDraft] = React.useState({});
  const [pendingId, setPendingId] = React.useState(null);
  const [status, setStatus] = React.useState({ loading: !cachedData, error: '' });

  React.useEffect(() => {
    let ignore = false;

    fetchMeasurements()
      .then((nextData) => {
        if (!ignore) {
          setData({
            assignments: nextData.directories.assignments,
            directories: nextData.directories
          });
          setDivision((current) =>
            nextData.divisions.length > 0 && !nextData.divisions.includes(current) ? nextData.divisions[0] : current
          );
          setStatus({ loading: false, error: '' });
        }
      })
      .catch((error) => {
        if (!ignore) {
          setStatus({ loading: false, error: 'Backend недоступен, показаны резервные данные.' });
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  const refreshAssignments = async () => {
    invalidatePageCache();
    const nextData = await fetchMeasurements();
    setData({
      assignments: nextData.directories.assignments,
      directories: nextData.directories
    });
  };

  const divisionOptions =
    data.directories.subdivisions.length > 0 ? data.directories.subdivisions.map((item) => item.name) : divisions;
  const selectedSubdivision = data.directories.subdivisions.find((item) => item.name === division);
  const visibleAssignments = data.assignments.filter((row) =>
    selectedSubdivision ? Number(row.subdivisionId) === Number(selectedSubdivision.id) : row.subdivision === division
  );
  const brigadeOptions = data.directories.brigades.filter(
    (brigade) => Number(brigade.subdivisionId) === Number(selectedSubdivision?.id)
  );
  const territoryOptions = data.directories.territories.filter(
    (territory) => Number(territory.subdivisionId) === Number(selectedSubdivision?.id)
  );

  const selectDivision = (value) => {
    setDivision(value);
    setCreating(false);
    setEditingId(null);
  };

  const updateDraft = (field, value) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const startCreate = () => {
    if (!selectedSubdivision || brigadeOptions.length === 0 || territoryOptions.length === 0) {
      window.alert('Для выбранного подразделения нужны бригады и территории.');
      return;
    }

    setEditingId(null);
    setCreating(true);
    setDraft({
      brigadeId: brigadeOptions[0].id,
      territoryId: territoryOptions[0].id
    });
  };

  const startEdit = (row) => {
    setCreating(false);
    setEditingId(row.id);
    setDraft({
      brigadeId: row.brigadeId,
      territoryId: row.territoryId
    });
  };

  const buildAssignmentPayload = (sourceRow = {}) => {
    const brigade = data.directories.brigades.find((item) => Number(item.id) === Number(draft.brigadeId));
    const territory = data.directories.territories.find((item) => Number(item.id) === Number(draft.territoryId));

    return {
      brigade: Number(draft.brigadeId),
      territory: Number(draft.territoryId),
      author: sourceRow.author || brigade?.author || territory?.author
    };
  };

  const saveCreate = async () => {
    setPendingId('create');

    try {
      await apiResources.assignments.create(buildAssignmentPayload());
      setCreating(false);
      setDraft({});
      await refreshAssignments();
    } catch (error) {
      window.alert('Не удалось создать назначение. Проверь, что такая связь ещё не создана.');
    } finally {
      setPendingId(null);
    }
  };

  const saveEdit = async (row) => {
    setPendingId(row.id);

    try {
      await apiResources.assignments.update(row.id, buildAssignmentPayload(row));
      setEditingId(null);
      setDraft({});
      await refreshAssignments();
    } catch (error) {
      window.alert('Не удалось сохранить назначение.');
    } finally {
      setPendingId(null);
    }
  };

  const deleteRow = async (row) => {
    if (!window.confirm(`Удалить назначение ${row.brigade} -> ${row.territory}?`)) {
      return;
    }

    setPendingId(row.id);

    try {
      await apiResources.assignments.destroy(row.id);
      await refreshAssignments();
    } catch (error) {
      window.alert('Не удалось удалить назначение.');
    } finally {
      setPendingId(null);
    }
  };

  const renderAssignmentInputs = () => (
      <>
        <td>{division}</td>
        <td>
          <select value={draft.brigadeId} onChange={(event) => updateDraft('brigadeId', event.target.value)}>
            {brigadeOptions.map((brigade) => (
              <option value={brigade.id} key={brigade.id}>
                {brigade.name}
              </option>
            ))}
          </select>
        </td>
        <td>
          <select value={draft.territoryId} onChange={(event) => updateDraft('territoryId', event.target.value)}>
            {territoryOptions.map((territory) => (
              <option value={territory.id} key={territory.id}>
                {territory.name}
              </option>
            ))}
          </select>
        </td>
      </>
    );

  return (
    <>
      <section className="page-heading">
        <div>
          <p className="eyebrow">Связь бригад и территорий</p>
          <h1>Назначения бригад</h1>
        </div>
        <a className="action-link" href="#/positions">
          Назад к позициям
        </a>
      </section>

      <ApiNotice status={status} />
      <section className="toolbar">
        <div className="control-group" aria-label="Подразделение">
          {divisionOptions.map((item) => (
            <button className={division === item ? 'selected' : ''} onClick={() => selectDivision(item)} key={item}>
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="table-section">
        <div className="section-title-row">
          <h2>Назначения: {division}</h2>
          <button className="action-link compact" type="button" onClick={startCreate}>
            <Plus size={16} />
            Создать назначение
          </button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Подразделение</th>
                <th>Бригада</th>
                <th>Территория</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {creating && (
                <tr>
                  {renderAssignmentInputs()}
                  <td>
                    <div className="row-actions">
                      <button
                        className="icon-button success"
                        type="button"
                        onClick={saveCreate}
                        disabled={pendingId === 'create'}
                        title="Создать"
                      >
                        <Save size={16} />
                      </button>
                      <button
                        className="icon-button"
                        type="button"
                        onClick={() => setCreating(false)}
                        disabled={pendingId === 'create'}
                        title="Отменить"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )}
              {visibleAssignments.map((row) => (
                <tr key={row.id}>
                  {editingId === row.id ? (
                    renderAssignmentInputs(row)
                  ) : (
                    <>
                      <td>{row.subdivision}</td>
                      <td>{row.brigade}</td>
                      <td>{row.territory}</td>
                    </>
                  )}
                  <td>
                    <div className="row-actions">
                      {editingId === row.id ? (
                        <>
                          <button
                            className="icon-button success"
                            type="button"
                            onClick={() => saveEdit(row)}
                            disabled={pendingId === row.id}
                            title="Сохранить"
                          >
                            <Save size={16} />
                          </button>
                          <button
                            className="icon-button"
                            type="button"
                            onClick={() => setEditingId(null)}
                            disabled={pendingId === row.id}
                            title="Отменить"
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="icon-button"
                            type="button"
                            onClick={() => startEdit(row)}
                            disabled={pendingId === row.id}
                            title="Редактировать"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            className="icon-button danger"
                            type="button"
                            onClick={() => deleteRow(row)}
                            disabled={pendingId === row.id}
                            title="Удалить"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function ApiNotice({ status, loadingText = 'Загружаю данные из backend...' }) {
  if (status.loading) {
    return <div className="api-notice">{loadingText}</div>;
  }

  if (status.error) {
    return <div className="api-notice warning">{status.error}</div>;
  }

  return null;
}

function KnowledgePage() {
  const literature = [
    ['Основы нефтехимии. Учебное пособие', 'PDF · 12.4 МБ · 15.04.2025'],
    ['Физико-химические свойства нефти и нефтепродуктов', 'PDF · 8.7 МБ · 22.03.2025'],
    ['Гидродинамика в технологических процессах', 'PDF · 5.3 МБ · 10.02.2025'],
    ['Каталог оборудования НПЗ. Часть 1', 'PDF · 25.1 МБ · 05.01.2025']
  ];
  const videos = [
    ['Процесс первичной переработки нефти', '23:45', '12.04.2025'],
    ['Химические реакции в нефтехимии', '18:30', '28.03.2025'],
    ['Оборудование: колонны и аппараты', '31:12', '15.02.2025']
  ];

  return (
    <>
      <section className="page-heading">
        <div>
          <h1>База знаний</h1>
        </div>
      </section>

      <section className="knowledge-tabs">
        {['Все материалы', 'Химия', 'Физика', 'Нефтехимия', 'Гидродинамика', 'Оборудование', 'Другое'].map(
          (item, index) => (
            <button className={index === 0 ? 'selected' : ''} type="button" key={item}>
              {item}
            </button>
          )
        )}
      </section>

      <section className="knowledge-layout">
        <div className="table-section knowledge-panel">
          <h2>Литература</h2>
          <div className="knowledge-list">
            {literature.map(([title, meta]) => (
              <article className="knowledge-row" key={title}>
                <div className="file-icon">PDF</div>
                <div>
                  <h3>{title}</h3>
                  <p>{meta}</p>
                </div>
                <button type="button">Скачать</button>
              </article>
            ))}
          </div>
          <a className="text-link" href="#/knowledge">Все документы</a>
        </div>

        <div className="table-section knowledge-panel">
          <h2>Видеоматериалы</h2>
          <div className="knowledge-list">
            {videos.map(([title, duration, date]) => (
              <article className="video-row" key={title}>
                <div className="video-thumb">
                  <span>▶</span>
                  <em>{duration}</em>
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{date}</p>
                </div>
              </article>
            ))}
          </div>
          <a className="text-link" href="#/knowledge">Все видео</a>
        </div>
      </section>
    </>
  );
}

function LegacyKnowledgePage() {
  return (
    <>
      <section className="knowledge-grid">
        {knowledgeItems.map((item) => (
          <article className="knowledge-card" key={item.title}>
            <div className="knowledge-topline">
              <span>{item.type}</span>
              <em>{item.topic}</em>
            </div>
            <BookOpen size={24} />
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <button>Открыть</button>
          </article>
        ))}
      </section>
    </>
  );
}

function LoginPage({ onLogin }) {
  const [form, setForm] = React.useState({ name: '', password: '' });
  const [status, setStatus] = React.useState({ loading: false, error: '' });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ loading: true, error: '' });

    try {
      await onLogin(form);
    } catch (error) {
      setStatus({ loading: false, error: 'Не удалось войти. Проверь название подразделения и пароль.' });
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  return (
    <section className="auth-page">
      <form className="login-panel" onSubmit={handleSubmit}>
        <a className="brand auth-brand" href="#/">
          <ProjectLogo />
        </a>
        <h1>Допуск к системе</h1>
        <label>
          Подразделение
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Например, УГОДТ"
            autoComplete="username"
            required
          />
        </label>
        <label>
          Пароль
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Введите пароль"
            autoComplete="current-password"
            required
          />
        </label>
        {status.error && <div className="login-error">{status.error}</div>}
        <button type="submit" disabled={status.loading}>
          <LogIn size={18} />
          {status.loading ? 'Входим...' : 'Войти'}
        </button>
      </form>
    </section>
  );
}

createRoot(document.getElementById('root')).render(<App />);
