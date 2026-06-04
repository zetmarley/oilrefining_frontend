const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/backend-api';
const ACCESS_TOKEN_KEY = 'operator_bear_access';
const REFRESH_TOKEN_KEY = 'operator_bear_refresh';
const PERSISTENT_CACHE_PREFIX = 'operator_bear_cache_v2_';
const PERSISTENT_CACHE_KEYS = new Set(['weather', 'markets', 'news']);
const pageCache = new Map();

const CACHE_TTL = {
  measurements: 5 * 60 * 1000,
  directories: 5 * 60 * 1000,
  weather: 2 * 60 * 60 * 1000,
  markets: 12 * 60 * 60 * 1000,
  news: 2 * 60 * 60 * 1000
};

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  pageCache.clear();
}

export function invalidatePageCache() {
  pageCache.clear();
}

export async function login({ name, password }) {
  const data = await request('/users/token/', {
    method: 'POST',
    auth: false,
    body: { name, password }
  });

  localStorage.setItem(ACCESS_TOKEN_KEY, data.access);
  localStorage.setItem(REFRESH_TOKEN_KEY, data.refresh);
  return data;
}

export async function fetchMeasurements() {
  return cached('measurements', CACHE_TTL.measurements, async () => normalizeMeasurementData(await fetchDirectoryData()));
}

export async function fetchDirectoryData() {
  return cached('directories', CACHE_TTL.directories, async () => {
    const [subdivisions, territories, brigades, assignments, positions, thermometers, manometers] = await Promise.all([
      request('/subdivision/'),
      request('/territory/'),
      request('/brigade/'),
      request('/bta/'),
      request('/position/'),
      request('/thermometer/'),
      request('/manometer/')
    ]);

    return {
      subdivisions: asArray(subdivisions),
      territories: asArray(territories),
      brigades: asArray(brigades),
      assignments: asArray(assignments),
      positions: asArray(positions),
      thermometers: asArray(thermometers),
      manometers: asArray(manometers)
    };
  });
}

export const apiResources = {
  subdivisions: crudResource('/subdivision'),
  territories: crudResource('/territory'),
  brigades: crudResource('/brigade'),
  assignments: crudResource('/bta'),
  positions: crudResource('/position'),
  thermometers: crudResource('/thermometer'),
  manometers: crudResource('/manometer')
};

function crudResource(basePath) {
  return {
    list: () => request(`${basePath}/`),
    retrieve: (id) => request(`${basePath}/${id}/`),
    create: (body) => mutate(`${basePath}/create/`, { method: 'POST', body }),
    update: (id, body) => mutate(`${basePath}/update/${id}/`, { method: 'PUT', body }),
    patch: (id, body) => mutate(`${basePath}/update/${id}/`, { method: 'PATCH', body }),
    destroy: (id) => mutate(`${basePath}/destroy/${id}/`, { method: 'DELETE' })
  };
}

export async function fetchWeatherSummary() {
  return cached('weather', CACHE_TTL.weather, async () => {
    const data = await request('/api/weather/');

    return {
      temperature: `${Math.round(data.main.temp)} C`,
      humidity: `${data.main.humidity}%`,
      windSpeed: `${Math.round(data.wind.speed)} м/с`,
      windDirection: windDegToDirection(data.wind.deg)
    };
  });
}

export async function fetchMarketQuotes() {
  return cached('markets', CACHE_TTL.markets, async () => {
    const data = await request('/api/markets/');
    const usdRub = Number(data.USD);
    const eurRub = Number(data.EUR);
    const brentUsd = Number(data.Brent);
    const goldRubPerGram = Number(data.Gold) / 31.1034768;

    return [
      { name: 'Доллар', value: `${formatNumber(usdRub)} RUB`, change: 'API' },
      { name: 'Евро', value: `${formatNumber(eurRub)} RUB`, change: 'API' },
      { name: 'Золото', value: `${formatNumber(goldRubPerGram)} RUB/г`, change: 'API' },
      { name: 'Brent', value: `${formatNumber(brentUsd)} USD/барр.`, change: 'API' }
    ];
  });
}

export async function fetchNews() {
  return cached('news', CACHE_TTL.news, async () => {
    const data = await request('/api/news/');
    return asArray(data).filter((item) => item.title);
  });
}

export function getCachedMeasurements() {
  return getCachedValue('measurements', CACHE_TTL.measurements);
}

export function getCachedDirectoryData() {
  return getCachedValue('directories', CACHE_TTL.directories);
}

export function getCachedWeatherSummary() {
  return getCachedValue('weather', CACHE_TTL.weather);
}

export function getCachedWeatherUpdatedAt() {
  return getCachedSavedAt('weather', CACHE_TTL.weather);
}

export function getCachedMarketQuotes() {
  return getCachedValue('markets', CACHE_TTL.markets);
}

export function getCachedMarketQuotesUpdatedAt() {
  return getCachedSavedAt('markets', CACHE_TTL.markets);
}

export function getCachedNews() {
  return getCachedValue('news', CACHE_TTL.news);
}

async function request(path, options = {}) {
  const { method = 'GET', body, auth = true } = options;
  const headers = {
    Accept: 'application/json'
  };

  if (body) {
    headers['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = getAccessToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `API request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

async function mutate(path, options) {
  const data = await request(path, options);
  invalidatePageCache();
  return data;
}

function cached(key, ttl, loader) {
  const cachedValue = getCachedValue(key, ttl);

  if (cachedValue !== undefined) {
    return Promise.resolve(cachedValue);
  }

  const current = pageCache.get(key);

  if (current?.promise) {
    return current.promise;
  }

  const promise = loader()
    .then((value) => {
      const entry = {
        value,
        savedAt: Date.now()
      };
      pageCache.set(key, entry);
      writePersistentCache(key, entry);
      return value;
    })
    .catch((error) => {
      pageCache.delete(key);
      throw error;
    });

  pageCache.set(key, {
    promise,
    savedAt: Date.now()
  });

  return promise;
}

function getCachedValue(key, ttl) {
  const entry = getCacheEntry(key, ttl);

  if (!entry) {
    return undefined;
  }

  return entry.value;
}

function getCachedSavedAt(key, ttl) {
  const entry = getCacheEntry(key, ttl);

  return entry ? new Date(entry.savedAt).toISOString() : '';
}

function getCacheEntry(key, ttl) {
  const memoryEntry = pageCache.get(key);

  if (isFreshCacheEntry(memoryEntry, ttl)) {
    return memoryEntry;
  }

  if (memoryEntry) {
    pageCache.delete(key);
  }

  const persistentEntry = readPersistentCache(key);

  if (isFreshCacheEntry(persistentEntry, ttl)) {
    pageCache.set(key, persistentEntry);
    return persistentEntry;
  }

  if (persistentEntry) {
    removePersistentCache(key);
  }

  return null;
}

function isFreshCacheEntry(entry, ttl) {
  return Boolean(entry?.value !== undefined && entry.savedAt && Date.now() - entry.savedAt <= ttl);
}

function readPersistentCache(key) {
  if (!PERSISTENT_CACHE_KEYS.has(key)) {
    return null;
  }

  try {
    const rawValue = localStorage.getItem(`${PERSISTENT_CACHE_PREFIX}${key}`);
    return rawValue ? JSON.parse(rawValue) : null;
  } catch (error) {
    removePersistentCache(key);
    return null;
  }
}

function writePersistentCache(key, entry) {
  if (!PERSISTENT_CACHE_KEYS.has(key)) {
    return;
  }

  try {
    localStorage.setItem(`${PERSISTENT_CACHE_PREFIX}${key}`, JSON.stringify(entry));
  } catch (error) {
    removePersistentCache(key);
  }
}

function removePersistentCache(key) {
  if (!PERSISTENT_CACHE_KEYS.has(key)) {
    return;
  }

  localStorage.removeItem(`${PERSISTENT_CACHE_PREFIX}${key}`);
}

function asArray(data) {
  if (Array.isArray(data)) {
    return data;
  }

  return data?.results || [];
}

function normalizeMeasurementData(data) {
  const subdivisionsById = new Map(data.subdivisions.map((item) => [item.id, item]));
  const territoriesById = new Map(data.territories.map((item) => [item.id, item]));
  const brigadesById = new Map(data.brigades.map((item) => [item.id, item]));
  const positionsById = new Map(data.positions.map((item) => [item.id, item]));
  const assignmentsByTerritoryId = new Map(data.assignments.map((item) => [item.territory, item]));

  const normalizeInstrument = (item) => {
    const position = positionsById.get(item.position);
    const subdivision = subdivisionsById.get(item.subdivision);
    const territory = territoriesById.get(position?.territory);
    const assignment = assignmentsByTerritoryId.get(position?.territory);
    const brigade = brigadesById.get(assignment?.brigade);

    return {
      id: item.id,
      positionId: item.position,
      subdivisionId: item.subdivision,
      author: item.author,
      division: subdivision?.name || String(item.subdivision || ''),
      place: position?.name || `Позиция #${item.position}`,
      brigade: formatBrigadeName(brigade?.name, territory),
      nextCheck: item.next_verification_date,
      serial: item.serial_number,
      scale: item.scale,
      unit: item.unit,
      note: item.notes || '',
      isWorking: item.is_working
    };
  };

  return {
    divisions: data.subdivisions.map((item) => item.name),
    directories: normalizeDirectories(data, {
      subdivisionsById,
      territoriesById
    }),
    thermometers: data.thermometers.map(normalizeInstrument),
    manometers: data.manometers.map(normalizeInstrument),
    positions: data.positions.map((item) => {
      const subdivision = subdivisionsById.get(item.subdivision);
      const territory = territoriesById.get(item.territory);
      const assignment = assignmentsByTerritoryId.get(item.territory);
      const brigade = brigadesById.get(assignment?.brigade);

      return {
        id: item.id,
        title: item.name,
        subdivisionId: item.subdivision,
        territoryId: item.territory,
        division: subdivision?.name || String(item.subdivision || ''),
        group: mapTerritoryGroup(territory?.territory_type),
        brigade: formatBrigadeName(brigade?.name, territory),
        territory: territory?.name || `Территория #${item.territory}`,
        type: item.device_type === 'thermometer' ? 'для термометров' : 'для манометров',
        author: item.author
      };
    })
  };
}

export function normalizeDirectories(data, maps = {}) {
  const subdivisionsById = maps.subdivisionsById || new Map(data.subdivisions.map((item) => [item.id, item]));
  const territoriesById = maps.territoriesById || new Map(data.territories.map((item) => [item.id, item]));
  const brigadesById = new Map(data.brigades.map((item) => [item.id, item]));

  return {
    subdivisions: data.subdivisions.map((item) => ({
      id: item.id,
      name: item.name,
      author: item.author
    })),
    territories: data.territories.map((item) => ({
      id: item.id,
      name: item.name,
      group: mapTerritoryGroup(item.territory_type),
      territoryType: item.territory_type,
      subdivisionId: item.subdivision,
      subdivision: subdivisionsById.get(item.subdivision)?.name || `Подразделение #${item.subdivision}`,
      author: item.author
    })),
    brigades: data.brigades.map((item) => ({
      id: item.id,
      name: item.name,
      subdivisionId: item.subdivision,
      subdivision: subdivisionsById.get(item.subdivision)?.name || `Подразделение #${item.subdivision}`,
      author: item.author
    })),
    assignments: data.assignments.map((item) => {
      const brigade = brigadesById.get(item.brigade);
      const territory = territoriesById.get(item.territory);
      const subdivision = subdivisionsById.get(territory?.subdivision || brigade?.subdivision);

      return {
        id: item.id,
        brigadeId: item.brigade,
        territoryId: item.territory,
        subdivisionId: territory?.subdivision || brigade?.subdivision,
        subdivision: subdivision?.name || 'Н/Д',
        brigade: formatBrigadeName(brigade?.name || `Бригада #${item.brigade}`, territory),
        territory: territory?.name || `Территория #${item.territory}`,
        group: mapTerritoryGroup(territory?.territory_type),
        author: item.author
      };
    })
  };
}

function mapTerritoryGroup(value) {
  const groups = {
    A: 'А',
    B: 'Б',
    C: 'В',
    D: 'Г',
    GENERAL: 'Общая'
  };

  return groups[value] || value || 'Без группы';
}

function formatBrigadeName(value, territory) {
  if (territory?.territory_type === 'GENERAL') {
    return 'Общая';
  }

  if (!value) {
    return 'Не назначена';
  }

  const text = String(value).trim();
  const number = text.match(/\d+/);

  if (number) {
    return number[0];
  }

  return text.replace(/^(УГОДТ|ОЗХ|УПВ)\s+/i, '').replace(/^Бригада\s+/i, '');
}

function windDegToDirection(deg) {
  if (typeof deg !== 'number') {
    return 'Н/Д';
  }

  const directions = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'];
  return directions[Math.round(deg / 45) % directions.length];
}

function formatNumber(value) {
  return new Intl.NumberFormat('ru-RU', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0
  }).format(value);
}
