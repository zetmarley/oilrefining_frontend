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
  Navigation,
  Newspaper,
  Pencil,
  Save,
  ShieldCheck,
  Thermometer,
  Trash2,
  Wind,
  X
} from 'lucide-react';
import {
  apiResources,
  clearTokens,
  getCachedDirectoryData,
  getCachedMarketQuotes,
  getCachedMeasurements,
  getCachedNews,
  getCachedWeatherSummary,
  fetchMarketQuotes,
  fetchMeasurements,
  fetchNews,
  fetchWeatherSummary,
  getAccessToken,
  invalidatePageCache,
  login
} from './api';
import './styles.css';
import operatorBearLogo from './assets/operator-bear-logo.svg';

const navItems = [
  { href: '#/', label: 'На главную' },
  { href: '#/instruments', label: 'Термометры/Манометры' },
  { href: '#/knowledge', label: 'База знаний' }
];

const divisions = ['УГОДТ', 'ОЗХ', 'УПВ'];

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
  { title: 'Т-101, линия сырья', group: 'А', type: 'для термометров' },
  { title: 'Н-301, нагнетание', group: 'Б', type: 'для манометров' },
  { title: 'Коллектор пара', group: 'В', type: 'для манометров' },
  { title: 'Водоблок, обратная линия', group: 'Г', type: 'для термометров' }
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
        {route === '/knowledge' && <KnowledgePage />}
        {(route === '/' || !['/login', '/instruments', '/positions', '/knowledge'].includes(route)) && (
          <HomePage />
        )}
      </main>
      {!isAuth && <Footer />}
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
      <img className="bear-logo" src={operatorBearLogo} alt="" />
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

function HomePage() {
  const cachedWeather = getCachedWeatherSummary();
  const cachedMarkets = getCachedMarketQuotes();
  const cachedNews = getCachedNews();
  const [weatherSummary, setWeatherSummary] = React.useState(cachedWeather || weather);
  const [marketQuotes, setMarketQuotes] = React.useState(cachedMarkets || markets);
  const [newsItems, setNewsItems] = React.useState(cachedNews || []);
  const [status, setStatus] = React.useState({
    loading: !cachedWeather || !cachedMarkets,
    error: ''
  });

  React.useEffect(() => {
    let ignore = false;

    Promise.allSettled([fetchWeatherSummary(), fetchMarketQuotes(), fetchNews()]).then(
      ([weatherResult, marketResult, newsResult]) => {
      if (ignore) {
        return;
      }

      if (weatherResult.status === 'fulfilled') {
        setWeatherSummary(weatherResult.value);
      }

      if (marketResult.status === 'fulfilled') {
        setMarketQuotes(marketResult.value);
      }

      if (newsResult.status === 'fulfilled') {
        setNewsItems(newsResult.value);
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
          <CloudSun size={20} />
          <h2>Погода</h2>
          <span>п. Коченево</span>
        </div>
        <div className="dashboard-grid">
          <MetricCard icon={<Thermometer />} label="Температура" value={weatherSummary.temperature} />
          <MetricCard icon={<Droplets />} label="Влажность" value={weatherSummary.humidity} />
          <MetricCard icon={<Wind />} label="Скорость ветра" value={weatherSummary.windSpeed} />
          <MetricCard icon={<Navigation />} label="Направление ветра" value={weatherSummary.windDirection} />
        </div>
      </section>

      <section className="content-grid">
        <div className="panel">
          <div className="panel-title">
            <BarChart3 size={20} />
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
        </div>

        {newsItems.length > 0 && (
          <div className="panel">
            <div className="panel-title">
              <Newspaper size={20} />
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
    Доллар: <DollarSign />,
    Евро: <Euro />,
    Золото: <Coins />,
    Brent: <Fuel />
  };

  return <div className="quote-icon">{icons[name] || <BarChart3 />}</div>;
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
        onUpdate={handleUpdateInstrument}
        onDelete={handleDeleteInstrument}
      />
    </>
  );
}

function InstrumentTable({ kind, title, rows, positions, onUpdate, onDelete }) {
  const [editingId, setEditingId] = React.useState(null);
  const [draft, setDraft] = React.useState({});
  const [pendingId, setPendingId] = React.useState(null);

  const getPositionsForRow = (row) => {
    const deviceType = kind === 'thermometers' ? 'для термометров' : 'для манометров';
    const filteredPositions = positions.filter(
      (position) => position.type === deviceType && Number(position.subdivisionId) === Number(row.subdivisionId)
    );

    if (row.positionId && !filteredPositions.some((position) => Number(position.id) === Number(row.positionId))) {
      return [{ id: row.positionId, title: row.place }, ...filteredPositions];
    }

    return filteredPositions;
  };

  const startEdit = (row) => {
    setEditingId(row.id);
    setDraft({
      positionId: row.positionId,
      nextCheck: row.nextCheck,
      serial: row.serial,
      scale: row.scale,
      unit: row.unit,
      note: row.note
    });
  };

  const updateDraft = (field, value) => {
    setDraft((current) => ({ ...current, [field]: value }));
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
      <h2>{title}</h2>
      <div className="table-wrap">
        <table className="instrument-table">
          <thead>
            <tr>
              <th>Место установки</th>
              <th>Дата следующей поверки</th>
              <th>Заводской номер</th>
              <th>Шкала</th>
              <th>Ед. измерения</th>
              <th>Примечания</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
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
                    {editingId === row.id ? (
                      <input
                        type="date"
                        value={draft.nextCheck}
                        onChange={(event) => updateDraft('nextCheck', event.target.value)}
                      />
                    ) : (
                      row.nextCheck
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
  const [rows, setRows] = React.useState(cachedData?.positions || fallbackPositions);
  const [status, setStatus] = React.useState({ loading: !cachedData, error: '' });

  React.useEffect(() => {
    let ignore = false;

    fetchMeasurements()
      .then((data) => {
        if (!ignore && data.positions.length > 0) {
          setRows(data.positions);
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

  return (
    <>
      <section className="page-heading">
        <div>
          <p className="eyebrow">Редактирование перечня</p>
          <h1>Позиции</h1>
        </div>
        <a className="action-link" href="#/instruments">
          Назад к приборам
        </a>
      </section>

      <ApiNotice status={status} />
      <section className="table-section">
        <h2>Позиции установки</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Название</th>
                <th>Подразделение</th>
                <th>Территория</th>
                <th>Группа</th>
                <th>Назначение</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id || row.title}>
                  <td>{row.title}</td>
                  <td>{row.division || 'Н/Д'}</td>
                  <td>{row.territory || 'Н/Д'}</td>
                  <td>{row.group}</td>
                  <td>{row.type}</td>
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
