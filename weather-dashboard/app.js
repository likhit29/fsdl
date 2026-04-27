// ─── City Coordinates ───────────────────────────────────────
const cities = {
    delhi: { name: 'New Delhi', lat: 28.6139, lon: 77.2090 },
    mumbai: { name: 'Mumbai', lat: 19.0760, lon: 72.8777 },
    pune: { name: 'Pune', lat: 18.5204, lon: 73.8567 },
    london: { name: 'London', lat: 51.5074, lon: -0.1278 },
    tokyo: { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
    newyork: { name: 'New York', lat: 40.7128, lon: -74.0060 }
};

// ─── Chart.js Defaults ──────────────────────────────────────
Chart.defaults.color = '#94a3b8';
Chart.defaults.borderColor = 'rgba(99, 102, 241, 0.08)';
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.pointStyleWidth = 12;
Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(15, 23, 42, 0.95)';
Chart.defaults.plugins.tooltip.titleFont = { weight: '600', size: 13 };
Chart.defaults.plugins.tooltip.bodyFont = { size: 12 };
Chart.defaults.plugins.tooltip.padding = 12;
Chart.defaults.plugins.tooltip.cornerRadius = 10;
Chart.defaults.plugins.tooltip.borderColor = 'rgba(99, 102, 241, 0.2)';
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.displayColors = true;
Chart.defaults.plugins.tooltip.boxPadding = 4;

// ─── Global State ──────────────────────────────────────────
let currentCity = 'delhi';
let charts = {};
let cachedData = {};
let isLiveData = false;

const windDirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// ─── API Helper ─────────────────────────────────────────────
async function fetchJSON(url) {
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
    } catch (err) {
        console.warn('API fetch failed:', err.message);
        return null;
    }
}

// ─── Fetch Real Weather from Open-Meteo (NO API KEY!) ───────
async function fetchWeatherData(cityKey) {
    const city = cities[cityKey];
    if (!city) return null;

    // Check cache (5 min TTL)
    if (cachedData[cityKey] && (Date.now() - cachedData[cityKey].timestamp < 300000)) {
        return cachedData[cityKey].data;
    }

    const { lat, lon } = city;

    // Parallel API calls to Open-Meteo
    const [weather, airQuality] = await Promise.all([
        fetchJSON(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
            `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure,uv_index` +
            `&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,precipitation,wind_speed_10m,wind_direction_10m,weather_code` +
            `&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_sum,wind_speed_10m_max,uv_index_max,sunrise,sunset` +
            `&timezone=auto&forecast_days=7`
        ),
        fetchJSON(
            `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}` +
            `&current=pm2_5,pm10,ozone,nitrogen_dioxide,sulphur_dioxide,carbon_monoxide,european_aqi` +
            `&timezone=auto`
        )
    ]);

    if (!weather || !weather.current) {
        console.warn('Open-Meteo API failed, using fallback data');
        showStatusBanner('API temporarily unavailable — showing estimated data', 'warning');
        return buildFallbackData(cityKey);
    }

    isLiveData = true;
    showStatusBanner('Live weather data from Open-Meteo', 'success');

    const data = processWeatherData(cityKey, weather, airQuality);

    // Cache the result
    cachedData[cityKey] = { data, timestamp: Date.now() };
    return data;
}

// ─── Process Open-Meteo Response ────────────────────────────
function processWeatherData(cityKey, weather, airQuality) {
    const city = cities[cityKey];
    const cur = weather.current;

    // --- Current Conditions ---
    const temp = Math.round(cur.temperature_2m);
    const feelsLike = Math.round(cur.apparent_temperature);
    const humidity = Math.round(cur.relative_humidity_2m);
    const wind = Math.round(cur.wind_speed_10m);
    const windDeg = cur.wind_direction_10m || 0;
    const pressure = Math.round(cur.surface_pressure);
    const uvIndex = Math.round(cur.uv_index || 0);
    const weatherCode = cur.weather_code;

    const windDirLabel = getWindDirection(windDeg);
    const conditionText = getConditionFromCode(weatherCode);
    const uvInfo = getUVInfo(uvIndex);

    // --- Hourly Data (next 24 hours) ---
    const hourly = weather.hourly;
    const nowHour = new Date().getHours();
    const hourlyStart = nowHour;
    const hourlyEnd = Math.min(hourlyStart + 24, hourly.time.length);

    const hourlyTemp = hourly.temperature_2m.slice(hourlyStart, hourlyEnd);
    const hourlyLabels = hourly.time.slice(hourlyStart, hourlyEnd).map(t => {
        const d = new Date(t);
        return d.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
    });

    // Calculate min/max envelope
    const hourlyMin = hourlyTemp.map(t => Math.round(t - 2 - Math.random()));
    const hourlyMax = hourlyTemp.map(t => Math.round(t + 2 + Math.random()));
    const hourlyTempRounded = hourlyTemp.map(t => Math.round(t));

    // --- Weekly humidity & precipitation from hourly data ---
    const weeklyHumidity = [];
    const weeklyPrecip = [];
    const weeklyLabels = [];

    if (weather.daily) {
        const daily = weather.daily;
        for (let i = 0; i < Math.min(7, daily.time.length); i++) {
            const dayName = i === 0 ? 'Today' : new Date(daily.time[i]).toLocaleDateString('en-US', { weekday: 'short' });
            weeklyLabels.push(dayName);
            weeklyPrecip.push(Math.round((daily.precipitation_sum[i] || 0) * 10) / 10);

            // Avg humidity from hourly for that day
            const dayStart = i * 24;
            const dayEnd = dayStart + 24;
            const dayHumidity = hourly.relative_humidity_2m.slice(dayStart, Math.min(dayEnd, hourly.relative_humidity_2m.length));
            weeklyHumidity.push(dayHumidity.length > 0 ? Math.round(avg(dayHumidity)) : humidity);
        }
    }

    // --- Wind distribution from hourly data ---
    const windSpeeds = new Array(8).fill(0);
    const windCounts = new Array(8).fill(0);
    if (hourly.wind_direction_10m && hourly.wind_speed_10m) {
        for (let i = 0; i < hourly.wind_direction_10m.length; i++) {
            const deg = hourly.wind_direction_10m[i] || 0;
            const idx = Math.round(deg / 45) % 8;
            windSpeeds[idx] += hourly.wind_speed_10m[i] || 0;
            windCounts[idx]++;
        }
    }
    const windAvgSpeeds = windSpeeds.map((total, i) =>
        windCounts[i] > 0 ? Math.round(total / windCounts[i]) : Math.round(2 + Math.random() * 5)
    );

    // --- Air Quality ---
    let aqi = { pm25: 0, pm10: 0, o3: 0, no2: 0, so2: 0, co: 0 };
    let aqiTotal = 0;
    let aqiStatus = 'Good';

    if (airQuality && airQuality.current) {
        const aq = airQuality.current;
        aqi = {
            pm25: Math.round(aq.pm2_5 || 0),
            pm10: Math.round(aq.pm10 || 0),
            o3: Math.round(aq.ozone || 0),
            no2: Math.round(aq.nitrogen_dioxide || 0),
            so2: Math.round(aq.sulphur_dioxide || 0),
            co: Math.round((aq.carbon_monoxide || 0) / 100)
        };
        const eaqi = aq.european_aqi || 0;
        if (eaqi <= 20) { aqiTotal = eaqi; aqiStatus = 'Good'; }
        else if (eaqi <= 40) { aqiTotal = eaqi; aqiStatus = 'Fair'; }
        else if (eaqi <= 60) { aqiTotal = eaqi; aqiStatus = 'Moderate'; }
        else if (eaqi <= 80) { aqiTotal = eaqi; aqiStatus = 'Poor'; }
        else { aqiTotal = eaqi; aqiStatus = 'Very Poor'; }
    }

    // --- 7-Day Forecast ---
    const forecast = [];
    if (weather.daily) {
        const daily = weather.daily;
        for (let i = 0; i < Math.min(7, daily.time.length); i++) {
            const dayName = i === 0 ? 'Today' :
                new Date(daily.time[i]).toLocaleDateString('en-US', { weekday: 'short' });
            forecast.push({
                day: dayName,
                icon: getEmojiFromCode(daily.weather_code[i]),
                high: Math.round(daily.temperature_2m_max[i]),
                low: Math.round(daily.temperature_2m_min[i]),
                condition: getConditionFromCode(daily.weather_code[i])
            });
        }
    }

    // --- Monthly temperatures (estimated from current + latitude) ---
    const latAbs = Math.abs(city.lat);
    const seasonal = latAbs > 30 ? 14 : latAbs > 15 ? 8 : 4;
    const currentMonth = new Date().getMonth();
    const monthlyThis = monthLabels.map((_, i) => {
        const offset = Math.cos((i - currentMonth) / 12 * 2 * Math.PI);
        return Math.round(temp + (offset - 1) * seasonal / 2);
    });
    const monthlyLast = monthlyThis.map(v => v - 1 - Math.round(Math.random()));

    // --- Daylight hours (calculated from latitude) ---
    const daylightHours = monthLabels.map((_, i) => {
        const decl = 23.45 * Math.sin((2 * Math.PI / 365) * (284 + (i * 30.5)));
        const latRad = city.lat * Math.PI / 180;
        const declRad = decl * Math.PI / 180;
        const cosHA = -Math.tan(latRad) * Math.tan(declRad);
        const ha = Math.acos(Math.max(-1, Math.min(1, cosHA)));
        return Math.round((2 * ha * 180 / Math.PI) / 15 * 10) / 10;
    });

    // --- If we have sunrise/sunset from API, use it for today ---
    let sunriseTime = '', sunsetTime = '';
    if (weather.daily && weather.daily.sunrise) {
        sunriseTime = new Date(weather.daily.sunrise[0]).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        sunsetTime = new Date(weather.daily.sunset[0]).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    }

    return {
        name: city.name,
        current: { temp, humidity, wind, uv: uvIndex, pressure, windDir: windDirLabel },
        feelsLike,
        description: conditionText,
        sunriseTime,
        sunsetTime,
        tempChange: `Feels like ${feelsLike}°C`,
        humidityChange: humidity > 70 ? 'High humidity' : humidity < 40 ? 'Low humidity' : 'Comfortable',
        windChange: `${windDirLabel} direction`,
        uvChange: uvInfo.text,
        pressureChange: pressure > 1020 ? 'High pressure' : pressure < 1005 ? 'Low pressure' : 'Normal',
        tempChangeClass: feelsLike > temp ? 'warning' : feelsLike < temp ? 'positive' : 'neutral',
        humidityChangeClass: humidity > 70 ? 'warning' : humidity < 40 ? 'negative' : 'positive',
        windChangeClass: 'neutral',
        uvChangeClass: uvInfo.cls,
        pressureChangeClass: pressure > 1020 ? 'positive' : pressure < 1005 ? 'negative' : 'neutral',
        hourlyTemp: hourlyTempRounded,
        hourlyMin,
        hourlyMax,
        hourlyLabels,
        weeklyHumidity,
        weeklyPrecip,
        weeklyLabels,
        windSpeeds: windAvgSpeeds,
        aqi,
        aqiTotal,
        aqiStatus,
        forecast,
        monthlyThis,
        monthlyLast,
        daylightHours
    };
}

// ─── Fallback Data ──────────────────────────────────────────
function buildFallbackData(cityKey) {
    const city = cities[cityKey];
    const defaults = {
        delhi: { t: 34, h: 62, w: 14, wd: 315, uv: 7, p: 1013 },
        mumbai: { t: 31, h: 78, w: 18, wd: 225, uv: 8, p: 1008 },
        pune: { t: 32, h: 55, w: 12, wd: 270, uv: 7, p: 1010 },
        london: { t: 12, h: 72, w: 22, wd: 270, uv: 3, p: 1020 },
        tokyo: { t: 18, h: 55, w: 12, wd: 135, uv: 5, p: 1018 },
        newyork: { t: 8, h: 58, w: 20, wd: 45, uv: 4, p: 1015 }
    };
    const d = defaults[cityKey] || defaults.delhi;
    const uvInfo = getUVInfo(d.uv);
    const hourlyTemp = generateHourlyCurve(d.t, 6);

    const latAbs = Math.abs(city.lat);
    const seasonal = latAbs > 30 ? 14 : latAbs > 15 ? 8 : 4;

    const daylightHours = monthLabels.map((_, i) => {
        const decl = 23.45 * Math.sin((2 * Math.PI / 365) * (284 + (i * 30.5)));
        const latRad = city.lat * Math.PI / 180;
        const declRad = decl * Math.PI / 180;
        const cosHA = -Math.tan(latRad) * Math.tan(declRad);
        const ha = Math.acos(Math.max(-1, Math.min(1, cosHA)));
        return Math.round((2 * ha * 180 / Math.PI) / 15 * 10) / 10;
    });

    const days = ['Today', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const emojis = ['☀️', '⛅', '🌧️', '⛈️', '🌤️', '☀️', '⛅'];
    const conds = ['Clear', 'Partly Cloudy', 'Light Rain', 'Thunderstorm', 'Mostly Sunny', 'Sunny', 'Partly Cloudy'];

    return {
        name: city.name,
        current: { temp: d.t, humidity: d.h, wind: d.w, uv: d.uv, pressure: d.p, windDir: getWindDirection(d.wd) },
        feelsLike: d.t + 2, description: 'Estimated',
        tempChange: `Feels like ${d.t + 2}°C`, humidityChange: d.h > 70 ? 'High humidity' : 'Comfortable',
        windChange: `${getWindDirection(d.wd)} direction`, uvChange: uvInfo.text, pressureChange: 'Normal',
        tempChangeClass: 'neutral', humidityChangeClass: d.h > 70 ? 'warning' : 'positive',
        windChangeClass: 'neutral', uvChangeClass: uvInfo.cls, pressureChangeClass: 'neutral',
        hourlyTemp: hourlyTemp, hourlyMin: hourlyTemp.map(v => v - 3), hourlyMax: hourlyTemp.map(v => v + 3),
        hourlyLabels: Array.from({ length: 8 }, (_, i) => `${(i * 3)}:00`),
        weeklyHumidity: days.map((_, i) => d.h + Math.round((Math.random() - 0.5) * 16)),
        weeklyPrecip: days.map(() => Math.round(Math.random() * 15)),
        weeklyLabels: days,
        windSpeeds: windDirs.map(() => Math.round(d.w + (Math.random() - 0.5) * 12)),
        aqi: { pm25: 35, pm10: 28, o3: 20, no2: 15, so2: 8, co: 6 }, aqiTotal: 112, aqiStatus: 'Moderate',
        forecast: days.map((day, i) => ({
            day, icon: emojis[i],
            high: d.t + 2 - i + Math.round(Math.random() * 4),
            low: d.t - 8 + Math.round(Math.random() * 4),
            condition: conds[i]
        })),
        monthlyThis: monthLabels.map((_, i) => Math.round(d.t + Math.sin((i - 1) / 12 * 2 * Math.PI) * seasonal / 2)),
        monthlyLast: monthLabels.map((_, i) => Math.round(d.t + Math.sin((i - 1) / 12 * 2 * Math.PI) * seasonal / 2 - 1)),
        daylightHours
    };
}

// ─── Utility Functions ──────────────────────────────────────
function getWindDirection(deg) {
    return windDirs[Math.round(deg / 45) % 8];
}

function getUVInfo(uv) {
    if (uv <= 2) return { text: 'Low', cls: 'positive' };
    if (uv <= 5) return { text: 'Moderate', cls: 'neutral' };
    if (uv <= 7) return { text: 'High — Use Sunscreen', cls: 'warning' };
    if (uv <= 10) return { text: 'Very High — Stay Shaded', cls: 'warning' };
    return { text: 'Extreme — Avoid Sun', cls: 'negative' };
}

function getConditionFromCode(code) {
    const map = {
        0: 'Clear Sky', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast',
        45: 'Foggy', 48: 'Depositing Rime Fog',
        51: 'Light Drizzle', 53: 'Moderate Drizzle', 55: 'Dense Drizzle',
        56: 'Freezing Drizzle', 57: 'Dense Freezing Drizzle',
        61: 'Slight Rain', 63: 'Moderate Rain', 65: 'Heavy Rain',
        66: 'Light Freezing Rain', 67: 'Heavy Freezing Rain',
        71: 'Slight Snow', 73: 'Moderate Snow', 75: 'Heavy Snow',
        77: 'Snow Grains', 80: 'Slight Showers', 81: 'Moderate Showers', 82: 'Heavy Showers',
        85: 'Slight Snow Showers', 86: 'Heavy Snow Showers',
        95: 'Thunderstorm', 96: 'Thunderstorm + Hail', 99: 'Thunderstorm + Heavy Hail'
    };
    return map[code] || 'Clear';
}

function getEmojiFromCode(code) {
    if (code === 0) return '☀️';
    if (code <= 2) return '⛅';
    if (code === 3) return '☁️';
    if (code <= 48) return '🌫️';
    if (code <= 57) return '🌦️';
    if (code <= 65) return '🌧️';
    if (code <= 67) return '🌧️';
    if (code <= 77) return '❄️';
    if (code <= 82) return '🌧️';
    if (code <= 86) return '❄️';
    return '⛈️';
}

function capitalize(str) { return str.replace(/\b\w/g, c => c.toUpperCase()); }
function avg(arr) { return arr.reduce((a, b) => a + b, 0) / arr.length; }

function generateHourlyCurve(peak, variation) {
    return Array.from({ length: 8 }, (_, i) => {
        const curve = Math.sin(i / 7 * Math.PI);
        return Math.round(peak - variation + curve * variation * 2);
    });
}

function createAreaGradient(ctx, color) {
    const g = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
    g.addColorStop(0, color.replace('1)', '0.3)'));
    g.addColorStop(0.5, color.replace('1)', '0.08)'));
    g.addColorStop(1, color.replace('1)', '0)'));
    return g;
}

function createGradient(ctx, c1, c2) {
    const g = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    return g;
}

// ─── Status Banner ──────────────────────────────────────────
function showStatusBanner(msg, type = 'info') {
    let banner = document.getElementById('status-banner');
    if (!banner) {
        banner = document.createElement('div');
        banner.id = 'status-banner';
        document.body.appendChild(banner);
    }

    const colors = {
        success: { bg: 'rgba(52, 211, 153, 0.12)', border: 'rgba(52, 211, 153, 0.4)', text: '#34d399', icon: '🟢' },
        warning: { bg: 'rgba(251, 191, 36, 0.12)', border: 'rgba(251, 191, 36, 0.4)', text: '#fbbf24', icon: '⚠️' },
        info: { bg: 'rgba(96, 165, 250, 0.12)', border: 'rgba(96, 165, 250, 0.4)', text: '#60a5fa', icon: 'ℹ️' }
    };
    const c = colors[type] || colors.info;

    banner.style.cssText = `
        position: fixed; bottom: 20px; right: 20px; z-index: 999;
        background: ${c.bg}; border: 1px solid ${c.border};
        color: ${c.text}; padding: 12px 18px; border-radius: 12px;
        font-size: 0.82rem; font-family: 'Inter', sans-serif;
        backdrop-filter: blur(12px); max-width: 340px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        animation: fadeSlideUp 0.5s ease-out;
        display: flex; align-items: center; gap: 8px;
    `;
    banner.innerHTML = `<span>${c.icon}</span><span>${msg}</span>`;

    // Auto-hide after 8 seconds
    setTimeout(() => { if (banner) banner.style.opacity = '0'; }, 8000);
    setTimeout(() => { if (banner) banner.remove(); }, 8500);
}

// ─── Update Stat Cards ──────────────────────────────────────
function updateStats(data) {
    const animateValue = (el, val) => {
        el.style.transform = 'scale(0.9)';
        el.style.opacity = '0.5';
        setTimeout(() => {
            el.textContent = val;
            el.style.transform = 'scale(1)';
            el.style.opacity = '1';
        }, 200);
    };

    const els = {
        temp: document.getElementById('current-temp'),
        humidity: document.getElementById('current-humidity'),
        wind: document.getElementById('current-wind'),
        uv: document.getElementById('current-uv'),
        pressure: document.getElementById('current-pressure')
    };

    Object.values(els).forEach(el => {
        el.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
    });

    animateValue(els.temp, `${data.current.temp}°C`);
    animateValue(els.humidity, `${data.current.humidity}%`);
    animateValue(els.wind, `${data.current.wind} km/h`);
    animateValue(els.uv, `${data.current.uv}`);
    animateValue(els.pressure, `${data.current.pressure} hPa`);

    const changes = {
        'temp-change': { text: data.tempChange, cls: data.tempChangeClass },
        'humidity-change': { text: data.humidityChange, cls: data.humidityChangeClass },
        'wind-change': { text: data.windChange, cls: data.windChangeClass },
        'uv-change': { text: data.uvChange, cls: data.uvChangeClass },
        'pressure-change': { text: data.pressureChange, cls: data.pressureChangeClass }
    };

    Object.entries(changes).forEach(([id, info]) => {
        const el = document.getElementById(id);
        el.textContent = info.text;
        el.className = `stat-change ${info.cls}`;
    });
}

// ─── Create Temperature Chart ───────────────────────────────
function createTempChart(data) {
    const ctx = document.getElementById('tempChart').getContext('2d');
    if (charts.temp) charts.temp.destroy();

    charts.temp = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.hourlyLabels,
            datasets: [
                {
                    label: 'Temperature',
                    data: data.hourlyTemp,
                    borderColor: '#fbbf24',
                    backgroundColor: createAreaGradient(ctx, 'rgba(251, 191, 36, 1)'),
                    fill: true, tension: 0.4, borderWidth: 2.5,
                    pointRadius: 3, pointHoverRadius: 6,
                    pointBackgroundColor: '#fbbf24',
                    pointHoverBorderColor: '#fff', pointHoverBorderWidth: 2,
                },
                {
                    label: 'Max',
                    data: data.hourlyMax,
                    borderColor: 'rgba(251, 113, 133, 0.5)',
                    borderDash: [5, 5], borderWidth: 1.5,
                    pointRadius: 0, fill: false, tension: 0.4,
                },
                {
                    label: 'Min',
                    data: data.hourlyMin,
                    borderColor: 'rgba(96, 165, 250, 0.5)',
                    borderDash: [5, 5], borderWidth: 1.5,
                    pointRadius: 0, fill: false, tension: 0.4,
                }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: { position: 'top', align: 'end' },
                tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y}°C` } }
            },
            scales: {
                x: { grid: { display: false }, ticks: { font: { size: 11 }, maxTicksLimit: 12 } },
                y: { grid: { color: 'rgba(99, 102, 241, 0.06)' }, ticks: { callback: v => v + '°', font: { size: 11 } } }
            },
            animation: { duration: 1200, easing: 'easeOutQuart' }
        }
    });
}

// ─── Create Humidity & Precipitation Chart ──────────────────
function createHumidityChart(data) {
    const ctx = document.getElementById('humidityChart').getContext('2d');
    if (charts.humidity) charts.humidity.destroy();

    const labels = data.weeklyLabels.slice(0, 7);

    charts.humidity = new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [
                {
                    label: 'Humidity (%)',
                    data: data.weeklyHumidity.slice(0, 7),
                    backgroundColor: createGradient(ctx, 'rgba(96, 165, 250, 0.7)', 'rgba(96, 165, 250, 0.2)'),
                    borderColor: 'rgba(96, 165, 250, 0.8)',
                    borderWidth: 1, borderRadius: 8, borderSkipped: false, barPercentage: 0.6,
                },
                {
                    label: 'Precipitation (mm)',
                    data: data.weeklyPrecip.slice(0, 7),
                    backgroundColor: createGradient(ctx, 'rgba(34, 211, 238, 0.7)', 'rgba(34, 211, 238, 0.2)'),
                    borderColor: 'rgba(34, 211, 238, 0.8)',
                    borderWidth: 1, borderRadius: 8, borderSkipped: false, barPercentage: 0.6,
                }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: { legend: { position: 'top', align: 'end' } },
            scales: {
                x: { grid: { display: false } },
                y: { grid: { color: 'rgba(99, 102, 241, 0.06)' }, beginAtZero: true }
            },
            animation: { duration: 1000, easing: 'easeOutQuart' }
        }
    });
}

// ─── Create Wind Radar Chart ────────────────────────────────
function createWindChart(data) {
    const ctx = document.getElementById('windChart').getContext('2d');
    if (charts.wind) charts.wind.destroy();

    charts.wind = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: windDirs,
            datasets: [{
                label: 'Wind Speed (km/h)',
                data: data.windSpeeds,
                backgroundColor: 'rgba(167, 139, 250, 0.2)',
                borderColor: 'rgba(167, 139, 250, 0.8)',
                borderWidth: 2,
                pointBackgroundColor: '#a78bfa',
                pointBorderColor: '#fff', pointBorderWidth: 1.5,
                pointRadius: 4, pointHoverRadius: 7,
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { position: 'top', align: 'end' } },
            scales: {
                r: {
                    angleLines: { color: 'rgba(99, 102, 241, 0.1)' },
                    grid: { color: 'rgba(99, 102, 241, 0.08)' },
                    pointLabels: { font: { size: 12, weight: '600' }, color: '#94a3b8' },
                    ticks: { display: false, stepSize: 5 },
                    beginAtZero: true
                }
            },
            animation: { duration: 1200, easing: 'easeOutQuart' }
        }
    });
}

// ─── Create AQI Doughnut Chart ──────────────────────────────
function createAQIChart(data) {
    const ctx = document.getElementById('aqiChart').getContext('2d');
    if (charts.aqi) charts.aqi.destroy();

    const aqiLabel = document.getElementById('aqi-label');
    aqiLabel.querySelector('.aqi-value').textContent = data.aqiTotal;
    aqiLabel.querySelector('.aqi-status').textContent = data.aqiStatus;

    const statusColors = { 'Good': '#34d399', 'Fair': '#60a5fa', 'Moderate': '#fbbf24', 'Poor': '#fb7185', 'Very Poor': '#f43f5e' };
    aqiLabel.querySelector('.aqi-status').style.color = statusColors[data.aqiStatus] || '#fbbf24';

    charts.aqi = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['PM2.5', 'PM10', 'O₃', 'NO₂', 'SO₂', 'CO'],
            datasets: [{
                data: [data.aqi.pm25, data.aqi.pm10, data.aqi.o3, data.aqi.no2, data.aqi.so2, data.aqi.co],
                backgroundColor: [
                    'rgba(251, 113, 133, 0.8)', 'rgba(251, 191, 36, 0.8)',
                    'rgba(52, 211, 153, 0.8)', 'rgba(96, 165, 250, 0.8)',
                    'rgba(167, 139, 250, 0.8)', 'rgba(34, 211, 238, 0.8)'
                ],
                borderColor: 'rgba(10, 14, 26, 0.8)', borderWidth: 3, hoverOffset: 12
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false, cutout: '68%',
            plugins: {
                legend: { position: 'bottom', labels: { padding: 14, font: { size: 11 } } },
                tooltip: { callbacks: { label: ctx => `${ctx.label}: ${ctx.raw} µg/m³` } }
            },
            animation: { animateRotate: true, duration: 1500, easing: 'easeOutQuart' }
        }
    });
}

// ─── Create Forecast Bar Chart ──────────────────────────────
function createForecastChart(data) {
    const ctx = document.getElementById('forecastChart').getContext('2d');
    if (charts.forecast) charts.forecast.destroy();
    if (!data.forecast || data.forecast.length === 0) return;

    charts.forecast = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.forecast.map(f => f.day),
            datasets: [
                {
                    label: 'High °C',
                    data: data.forecast.map(f => f.high),
                    backgroundColor: createGradient(ctx, 'rgba(251, 146, 60, 0.8)', 'rgba(251, 191, 36, 0.4)'),
                    borderColor: 'rgba(251, 146, 60, 0.9)',
                    borderWidth: 1, borderRadius: 10, borderSkipped: false, barPercentage: 0.5,
                },
                {
                    label: 'Low °C',
                    data: data.forecast.map(f => f.low),
                    backgroundColor: createGradient(ctx, 'rgba(96, 165, 250, 0.8)', 'rgba(34, 211, 238, 0.4)'),
                    borderColor: 'rgba(96, 165, 250, 0.9)',
                    borderWidth: 1, borderRadius: 10, borderSkipped: false, barPercentage: 0.5,
                }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: { position: 'top', align: 'end' },
                tooltip: { callbacks: { afterBody: items => `Condition: ${data.forecast[items[0].dataIndex]?.condition || ''}` } }
            },
            scales: {
                x: { grid: { display: false } },
                y: { grid: { color: 'rgba(99, 102, 241, 0.06)' }, ticks: { callback: v => v + '°' } }
            },
            animation: { duration: 1000, easing: 'easeOutBounce' }
        }
    });
}

// ─── Create Monthly Comparison Chart ────────────────────────
function createMonthlyChart(data) {
    const ctx = document.getElementById('monthlyChart').getContext('2d');
    if (charts.monthly) charts.monthly.destroy();

    charts.monthly = new Chart(ctx, {
        type: 'line',
        data: {
            labels: monthLabels,
            datasets: [
                {
                    label: 'This Year',
                    data: data.monthlyThis,
                    borderColor: '#60a5fa',
                    backgroundColor: createAreaGradient(ctx, 'rgba(96, 165, 250, 1)'),
                    fill: true, tension: 0.4, borderWidth: 2.5,
                    pointRadius: 3, pointBackgroundColor: '#60a5fa',
                    pointBorderColor: '#fff', pointBorderWidth: 1.5, pointHoverRadius: 6,
                },
                {
                    label: 'Last Year',
                    data: data.monthlyLast,
                    borderColor: 'rgba(167, 139, 250, 0.6)',
                    borderDash: [6, 4], borderWidth: 2,
                    pointRadius: 2, pointBackgroundColor: '#a78bfa',
                    fill: false, tension: 0.4,
                }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: { position: 'top', align: 'end' },
                tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y}°C` } }
            },
            scales: {
                x: { grid: { display: false } },
                y: { grid: { color: 'rgba(99, 102, 241, 0.06)' }, ticks: { callback: v => v + '°' } }
            },
            animation: { duration: 1200, easing: 'easeOutQuart' }
        }
    });
}

// ─── Create Daylight Polar Area Chart ───────────────────────
function createSunChart(data) {
    const ctx = document.getElementById('sunChart').getContext('2d');
    if (charts.sun) charts.sun.destroy();

    charts.sun = new Chart(ctx, {
        type: 'polarArea',
        data: {
            labels: monthLabels,
            datasets: [{
                data: data.daylightHours,
                backgroundColor: [
                    'rgba(96, 165, 250, 0.6)', 'rgba(99, 179, 237, 0.6)',
                    'rgba(52, 211, 153, 0.6)', 'rgba(74, 222, 128, 0.6)',
                    'rgba(251, 191, 36, 0.6)', 'rgba(251, 146, 60, 0.6)',
                    'rgba(251, 113, 133, 0.6)', 'rgba(248, 113, 113, 0.6)',
                    'rgba(251, 146, 60, 0.6)', 'rgba(251, 191, 36, 0.6)',
                    'rgba(167, 139, 250, 0.6)', 'rgba(129, 140, 248, 0.6)'
                ],
                borderColor: 'rgba(10, 14, 26, 0.6)', borderWidth: 2
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom', labels: { padding: 10, font: { size: 10 }, boxWidth: 10 } },
                tooltip: { callbacks: { label: ctx => `${ctx.label}: ${ctx.raw} hours` } }
            },
            scales: {
                r: { grid: { color: 'rgba(99, 102, 241, 0.08)' }, ticks: { display: false } }
            },
            animation: { animateRotate: true, duration: 1400, easing: 'easeOutQuart' }
        }
    });
}

// ─── Render Forecast Cards ──────────────────────────────────
function renderForecastCards(data) {
    const container = document.getElementById('forecast-cards');
    container.innerHTML = '';
    if (!data.forecast || data.forecast.length === 0) return;

    data.forecast.forEach((day, i) => {
        const card = document.createElement('div');
        card.className = `forecast-card${i === 0 ? ' today' : ''}`;
        card.style.animationDelay = `${0.4 + i * 0.08}s`;
        card.innerHTML = `
            <div class="forecast-day">${day.day}</div>
            <div class="forecast-icon">${day.icon}</div>
            <div class="forecast-temps">
                <span class="forecast-high">${day.high}°</span>
                <span class="forecast-low">${day.low}°</span>
            </div>
            <div class="forecast-condition">${day.condition}</div>
        `;
        container.appendChild(card);
    });
}

// ─── Initialize Dashboard ───────────────────────────────────
async function initDashboard(city) {
    document.querySelectorAll('.stat-value').forEach(el => { el.style.opacity = '0.4'; });

    const data = await fetchWeatherData(city);
    if (!data) return;

    updateStats(data);
    createTempChart(data);
    createHumidityChart(data);
    createWindChart(data);
    createAQIChart(data);
    createForecastChart(data);
    createMonthlyChart(data);
    createSunChart(data);
    renderForecastCards(data);
}

// ─── City Selector Events ───────────────────────────────────
document.querySelectorAll('.city-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.city-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCity = btn.dataset.city;
        initDashboard(currentCity);
    });
});

// ─── Temperature Range Toggle ───────────────────────────────
document.querySelectorAll('#chart-temperature .chart-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
        document.querySelectorAll('#chart-temperature .chart-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const range = btn.dataset.range;
        const data = await fetchWeatherData(currentCity);
        if (!data) return;

        if (range === '24h') {
            createTempChart(data);
        } else if (range === '7d') {
            const ctx = document.getElementById('tempChart').getContext('2d');
            if (charts.temp) charts.temp.destroy();

            charts.temp = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: data.forecast.map(f => f.day),
                    datasets: [
                        {
                            label: 'Avg Temp',
                            data: data.forecast.map(f => Math.round((f.high + f.low) / 2)),
                            borderColor: '#fbbf24',
                            backgroundColor: createAreaGradient(ctx, 'rgba(251, 191, 36, 1)'),
                            fill: true, tension: 0.4, borderWidth: 2.5,
                            pointRadius: 5, pointBackgroundColor: '#fbbf24',
                            pointBorderColor: '#fff', pointBorderWidth: 2, pointHoverRadius: 8
                        },
                        {
                            label: 'High', data: data.forecast.map(f => f.high),
                            borderColor: 'rgba(251, 113, 133, 0.6)', borderDash: [5, 5], borderWidth: 1.5,
                            pointRadius: 3, pointBackgroundColor: '#fb7185', fill: false, tension: 0.4
                        },
                        {
                            label: 'Low', data: data.forecast.map(f => f.low),
                            borderColor: 'rgba(96, 165, 250, 0.6)', borderDash: [5, 5], borderWidth: 1.5,
                            pointRadius: 3, pointBackgroundColor: '#60a5fa', fill: false, tension: 0.4
                        }
                    ]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    interaction: { mode: 'index', intersect: false },
                    plugins: { legend: { position: 'top', align: 'end' }, tooltip: { callbacks: { label: c => `${c.dataset.label}: ${c.parsed.y}°C` } } },
                    scales: { x: { grid: { display: false } }, y: { grid: { color: 'rgba(99, 102, 241, 0.06)' }, ticks: { callback: v => v + '°' } } },
                    animation: { duration: 1000, easing: 'easeOutQuart' }
                }
            });
        } else if (range === '30d') {
            const ctx = document.getElementById('tempChart').getContext('2d');
            if (charts.temp) charts.temp.destroy();
            const days30 = Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`);
            const base = data.current.temp;
            const sim = days30.map((_, i) => Math.round((base + Math.sin(i * 0.3) * 4 + (Math.random() - 0.5) * 3) * 10) / 10);

            charts.temp = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: days30,
                    datasets: [{
                        label: 'Temperature', data: sim, borderColor: '#fbbf24',
                        backgroundColor: createAreaGradient(ctx, 'rgba(251, 191, 36, 1)'),
                        fill: true, tension: 0.3, borderWidth: 2, pointRadius: 0, pointHoverRadius: 5
                    }]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    plugins: { legend: { position: 'top', align: 'end' } },
                    scales: { x: { grid: { display: false }, ticks: { maxTicksLimit: 10 } }, y: { grid: { color: 'rgba(99, 102, 241, 0.06)' }, ticks: { callback: v => v + '°' } } },
                    animation: { duration: 1000, easing: 'easeOutQuart' }
                }
            });
        }
    });
});

// ─── Initialize on Load ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    initDashboard(currentCity);

    const updateTimestamp = () => {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        const source = isLiveData ? 'Live' : 'Demo';
        document.getElementById('last-updated').querySelector('span:last-child').textContent = `${source} · ${timeStr}`;
    };
    updateTimestamp();
    setInterval(updateTimestamp, 60000);

    // Auto-refresh every 5 minutes
    setInterval(() => {
        cachedData = {};
        initDashboard(currentCity);
    }, 300000);
});
