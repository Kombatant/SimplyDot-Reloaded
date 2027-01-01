#!/usr/bin/env node
// Runs src/watchface/index.js against a mock of the Zepp OS 1.0 API and prints, as JSON, the images
// the watch would draw for one scene, in drawing order. Used by tools/render_screenshot.py.
//
// Usage: TZ=America/Toronto node tools/render_scene.js '<scene json>'
// Scene fields (all optional): date [y, m, d], time [h, m, s] (24 h), h12 (true: 12-hour clock),
//   battery, steps, bio, hr, temp, icon (weather icon index, 3 = sun), city, unit (saved °c/°f choice:
//   1 °c, 2 °f), watchF (true: the watch itself is set to °f, so temp is in °f), colour (0-6),
//   aod (true: always-on screen), bat {last, seg, sinceH, rate} (battery history: level now, level at
//   the last charge, hours since it, learned rate in %/h, riseMin: minutes since a rise was seen live,
//   which makes the face show it as charging), taps ['battery', 'weather', ...],
//   wait (seconds to let pass after the taps), btOff (true: no connection to the phone).
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'src');
const ASSETS = path.join(ROOT, 'assets');
const sc = JSON.parse(process.argv[2] || '{}');

const [Y, Mo, D] = sc.date || [2026, 1, 3];
const [H, Mi, S] = sc.time || [21, 51, 45];
let clock = new Date(Y, Mo - 1, D, H, Mi, S).getTime();

// true image width from Zepp's TGA id block ("SOMH" + width); falls back to the TGA width
const widthCache = {};
function imgW(src) {
    if (!(src in widthCache)) {
        const b = fs.readFileSync(path.join(ASSETS, src));
        const idl = b[0];
        widthCache[src] = idl >= 6 && b.toString('latin1', 18, 22) === 'SOMH' ? b.readUInt16LE(22) : b.readUInt16LE(12);
    }
    return widthCache[src];
}

// ---------- mock API ----------
const widgets = [];
const timers = [];
const named = new Proxy({}, { get: (_, k) => k });
global.hmUI = {
    widget: named, prop: named, show_level: named, data_type: named, align: named, event: named,
    system_status: named, text_style: named,
    createWidget(type, p) {
        const w = {
            type, p: Object.assign({}, p), vis: true,
            setProperty(k, v) {
                if (k === 'VISIBLE') this.vis = v;
                else if (k === 'MORE') Object.assign(this.p, v);
                else if (k === 'SRC') this.p.src = v;
                else this.p[k] = v;
            },
            getProperty() { return 0; },
            addEventListener() {},
        };
        widgets.push(w);
        return w;
    },
};
global.hmSensor = {
    id: named, event: named,
    createSensor(id) {
        if (id === 'TIME') {
            return {
                get utc() { return clock; },
                get year() { return new Date(clock).getFullYear(); },
                get month() { return new Date(clock).getMonth() + 1; },
                get day() { return new Date(clock).getDate(); },
                get hour() { return new Date(clock).getHours(); },
                get minute() { return new Date(clock).getMinutes(); },
                get second() { return new Date(clock).getSeconds(); },
                addEventListener() {},
            };
        }
        if (id === 'BATTERY') return { get current() { return sc.bat ? sc.bat.last : (sc.battery || 97); }, addEventListener() {} };
        if (id === 'WEATHER') {
            return {
                get current() { return sc.temp === undefined ? 17 : sc.temp; },
                getForecastWeather() { return { cityName: sc.city || '', forecastData: { data: [], count: 0 }, tideData: { data: [], count: 0 } }; },
                addEventListener() {},
            };
        }
        return { current: 0, addEventListener() {} };
    },
};
const sysPro = {};
const files = {};
let nextFd = 1;
const fds = {};
global.hmFS = {
    O_RDONLY: 0, O_WRONLY: 1, O_RDWR: 2, O_CREAT: 64, O_TRUNC: 512,
    SysProGetInt: k => sysPro[k], SysProSetInt: (k, v) => { sysPro[k] = v; },
    SysProGetChars: k => sysPro[k], SysProSetChars: (k, v) => { sysPro[k] = v; },
    stat: n => files[n] ? [{ size: files[n].length }, 0] : [null, -1],
    stat_asset(n) {
        try { return [{ size: fs.statSync(path.join(ASSETS, n)).size }, 0]; } catch (e) { return [null, -1]; }
    },
    open(n) { const fd = nextFd++; fds[fd] = { data: () => files[n], set: b => { files[n] = b; } }; return fd; },
    open_asset(n) { const fd = nextFd++; const b = fs.readFileSync(path.join(ASSETS, n)); fds[fd] = { data: () => b, set() {} }; return fd; },
    read(fd, buf, off, len) { new Uint8Array(buf).set(fds[fd].data().subarray(0, len), off); return len; },
    write(fd, buf, off, len) { fds[fd].set(Buffer.from(buf.slice(off, off + len))); return len; },
    close(fd) { delete fds[fd]; },
};
global.timer = {
    createTimer(delay, period, cb) { const t = { at: clock + delay, cb, on: true }; timers.push(t); return t; },
    stopTimer(t) { if (t) t.on = false; },
};
global.hmSetting = new Proxy({
    getTemperatureUnit: () => (sc.watchF ? 1 : 0),
    is12HourFormat: () => sc.h12 !== false,
}, { get: (o, k) => (k in o ? o[k] : () => 0) });
global.hmBle = { connectStatus: () => !sc.btOff, addListener() {}, removeListener() {} };
global.hmApp = { packageInfo: () => ({}) };
let face = null;
global.DeviceRuntimeCore = {
    WidgetFactory: function () {}, HmDomApi: function () {},
    WatchFace: o => (face = o),
    HmLogger: { getLogger: () => ({ log() {} }) },
};
global.__$$hmAppManager$$__ = { currentApp: { current: {}, __globals__: { px: x => x } } };

// saved preferences and battery history, as if the face had been running
if (sc.colour !== undefined) sysPro.simple_dot_minute_colour = sc.colour + 1;
if (sc.unit) sysPro.simple_dot_temp_unit = sc.unit;
if (sc.bat) {
    const nowMin = Math.floor(clock / 60000);
    const v = [1, sc.bat.last, nowMin, sc.bat.seg, nowMin - Math.round(sc.bat.sinceH * 60), Math.round((sc.bat.rate || 0) * 1000),
               sc.bat.riseMin === undefined ? 0 : nowMin - sc.bat.riseMin];
    ['sd_bat_v', 'sd_bat_last', 'sd_bat_lastT', 'sd_bat_seg', 'sd_bat_segT', 'sd_bat_rate', 'sd_bat_riseT'].forEach((k, i) => { sysPro[k] = v[i]; });
}

const log = console.log;
console.log = () => {};
eval(fs.readFileSync(path.join(ROOT, 'watchface', 'index.js'), 'utf8'));
if (!face) throw new Error('face did not register');
face.build();

function advance(ms) {
    const end = clock + ms;
    for (;;) {
        const due = timers.filter(t => t.on && t.at <= end).sort((a, b) => a.at - b.at)[0];
        if (!due) break;
        clock = due.at;
        due.on = false;
        due.cb();
    }
    clock = end;
}
const buttons = widgets.filter(w => w.type === 'BUTTON');
for (const tap of sc.taps || []) {
    // the face creates its buttons in this order: battery, weather, clock
    const b = buttons[{ battery: 0, weather: 1, clock: 2 }[tap]];
    b.p.click_func();
    advance(100);
}
if (sc.wait) advance(sc.wait * 1000);
console.log = log;

// ---------- widgets -> images ----------
const now = new Date(clock);
let hour = now.getHours();
const pm = hour >= 12;
if (sc.h12 !== false) hour = hour % 12 || 12;
const two = n => String(n).padStart(2, '0');
const level = sc.aod ? 'ONLY_AOD' : 'ONLY_NORMAL';
const out = [];
const put = (src, x, y, w, h) => out.push({ src, x, y, w: w || imgW(src), h: h || null });
function digits(arr, str, x, y, space) {
    for (const ch of str) { const s = arr[Number(ch)]; put(s, x, y); x += imgW(s) + (space || 0); }
}
const DATA = { BATTERY: sc.battery || 97, STEP: sc.steps || 13054, BIO_CHARGE: sc.bio || 65, HEART: sc.hr || 132, WEATHER_CURRENT: sc.temp === undefined ? 17 : sc.temp };

for (const w of widgets) {
    const p = w.p;
    if (!w.vis || (p.show_level && p.show_level !== level)) continue;
    switch (w.type) {
        case 'IMG':
            put(p.src, p.x, p.y, p.w, p.h);
            break;
        case 'IMG_TIME':
            if (p.hour_array) digits(p.hour_array, two(hour), p.hour_startX, p.hour_startY, p.hour_space);
            if (p.minute_array) digits(p.minute_array, two(now.getMinutes()), p.minute_startX, p.minute_startY, p.minute_space);
            if (p.second_array) digits(p.second_array, two(now.getSeconds()), p.second_startX, p.second_startY, p.second_space);
            if (p.am_en_path && sc.h12 !== false) {
                if (pm) put(p.pm_en_path, p.pm_x, p.pm_y);
                else put(p.am_en_path, p.am_x, p.am_y);
            }
            break;
        case 'IMG_WEEK':
            put(p.week_en[(now.getDay() + 6) % 7], p.x, p.y);
            break;
        case 'IMG_DATE':
            if (p.day_en_array) digits(p.day_en_array, p.day_zero ? two(now.getDate()) : String(now.getDate()), p.day_startX, p.day_startY, p.day_space);
            if (p.month_en_array) put(p.month_en_array[now.getMonth()], p.month_startX, p.month_startY);
            break;
        case 'TEXT_IMG': {
            const v = DATA[p.type];
            const parts = [];
            if (v < 0 && p.negative_image) parts.push(p.negative_image);
            for (const ch of String(Math.abs(v))) parts.push(p.font_array[Number(ch)]);
            if (p.unit_en) parts.push(p.unit_en);
            let x = p.x + p.w - parts.reduce((a, s) => a + imgW(s) + (p.h_space || 0), 0);
            for (const s of parts) { put(s, x, p.y); x += imgW(s) + (p.h_space || 0); }
            break;
        }
        case 'IMG_LEVEL':
            put(p.image_array[sc.icon === undefined ? 3 : sc.icon], p.x, p.y);
            break;
        default:
            break;
    }
}
process.stdout.write(JSON.stringify(out));
