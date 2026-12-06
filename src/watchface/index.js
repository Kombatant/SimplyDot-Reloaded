    /*
    ** Watch_Face_Editor tool v 18.0
    ** watchface js version v2.1.1
    ** Copyright © SashaCX75. All Rights Reserved
    ** SimplyDot Reloaded v1.3.1 (Bip Max): colour switching, one-line date (ddd dd mmm yyyy), larger clock, red heart
    */

    try {
    (() => {
        //start of ignored block
        const __$$app$$__ = __$$hmAppManager$$__.currentApp;
        function getApp() {
            return __$$app$$__.app;
        }
        function getCurrentPage() {
            return __$$app$$__.current && __$$app$$__.current.module;
        }
        const __$$module$$__ = __$$app$$__.current;
        const h = new DeviceRuntimeCore.WidgetFactory(new DeviceRuntimeCore.HmDomApi(__$$app$$__, __$$module$$__));
        const {px} = __$$app$$__.__globals__;
        const logger = DeviceRuntimeCore.HmLogger.getLogger('watchface_SashaCX75')
        //end of ignored block

        const L = {"bg": [0, 0, 432, 514], "batt": [301, 113, 86], "week": [46, 140], "day": [135, 136], "month": [209, 140], "year": [298, 136], "dig_w": 29, "hour": [19, 176], "minute": [178, 176], "ampm": [345, 174], "second": [345, 232], "aod_ampm": [345, 185], "hm_space": -13, "sec_space": -6, "step": [113, 174, 292], "step_icon": [301, 292], "temp": [215, 153, 342], "weather": [372, 343], "hr": [281, 87, 392], "heart": [372, 392], "bio": [152, 113, 392], "small_h": 37, "bat_h": 37, "step_h": 37, "popup": {"right": 414, "dig_y": 86, "dig_w": 29, "word_y": 90, "gap": 16, "gap_ww": 20, "unit_gap": 3, "dig_h": 37, "word_h": 38}, "bat_tap": [224, 78, 202, 52], "tap": [13, 178, 407, 108]};
        const SETS = {"mn": [["c0_mn_13.png", "c0_mn_14.png", "c0_mn_15.png", "c0_mn_16.png", "c0_mn_17.png", "c0_mn_18.png", "c0_mn_19.png", "c0_mn_20.png", "c0_mn_21.png", "c0_mn_22.png"], ["c1_mn_13.png", "c1_mn_14.png", "c1_mn_15.png", "c1_mn_16.png", "c1_mn_17.png", "c1_mn_18.png", "c1_mn_19.png", "c1_mn_20.png", "c1_mn_21.png", "c1_mn_22.png"], ["c2_mn_13.png", "c2_mn_14.png", "c2_mn_15.png", "c2_mn_16.png", "c2_mn_17.png", "c2_mn_18.png", "c2_mn_19.png", "c2_mn_20.png", "c2_mn_21.png", "c2_mn_22.png"], ["c3_mn_13.png", "c3_mn_14.png", "c3_mn_15.png", "c3_mn_16.png", "c3_mn_17.png", "c3_mn_18.png", "c3_mn_19.png", "c3_mn_20.png", "c3_mn_21.png", "c3_mn_22.png"], ["c4_mn_13.png", "c4_mn_14.png", "c4_mn_15.png", "c4_mn_16.png", "c4_mn_17.png", "c4_mn_18.png", "c4_mn_19.png", "c4_mn_20.png", "c4_mn_21.png", "c4_mn_22.png"], ["c5_mn_13.png", "c5_mn_14.png", "c5_mn_15.png", "c5_mn_16.png", "c5_mn_17.png", "c5_mn_18.png", "c5_mn_19.png", "c5_mn_20.png", "c5_mn_21.png", "c5_mn_22.png"], ["c6_mn_13.png", "c6_mn_14.png", "c6_mn_15.png", "c6_mn_16.png", "c6_mn_17.png", "c6_mn_18.png", "c6_mn_19.png", "c6_mn_20.png", "c6_mn_21.png", "c6_mn_22.png"]], "ma": [["c0_ma_100.png", "c0_ma_101.png", "c0_ma_102.png", "c0_ma_103.png", "c0_ma_104.png", "c0_ma_105.png", "c0_ma_106.png", "c0_ma_107.png", "c0_ma_108.png", "c0_ma_109.png"], ["c1_ma_100.png", "c1_ma_101.png", "c1_ma_102.png", "c1_ma_103.png", "c1_ma_104.png", "c1_ma_105.png", "c1_ma_106.png", "c1_ma_107.png", "c1_ma_108.png", "c1_ma_109.png"], ["c2_ma_100.png", "c2_ma_101.png", "c2_ma_102.png", "c2_ma_103.png", "c2_ma_104.png", "c2_ma_105.png", "c2_ma_106.png", "c2_ma_107.png", "c2_ma_108.png", "c2_ma_109.png"], ["c3_ma_100.png", "c3_ma_101.png", "c3_ma_102.png", "c3_ma_103.png", "c3_ma_104.png", "c3_ma_105.png", "c3_ma_106.png", "c3_ma_107.png", "c3_ma_108.png", "c3_ma_109.png"], ["c4_ma_100.png", "c4_ma_101.png", "c4_ma_102.png", "c4_ma_103.png", "c4_ma_104.png", "c4_ma_105.png", "c4_ma_106.png", "c4_ma_107.png", "c4_ma_108.png", "c4_ma_109.png"], ["c5_ma_100.png", "c5_ma_101.png", "c5_ma_102.png", "c5_ma_103.png", "c5_ma_104.png", "c5_ma_105.png", "c5_ma_106.png", "c5_ma_107.png", "c5_ma_108.png", "c5_ma_109.png"], ["c6_ma_100.png", "c6_ma_101.png", "c6_ma_102.png", "c6_ma_103.png", "c6_ma_104.png", "c6_ma_105.png", "c6_ma_106.png", "c6_ma_107.png", "c6_ma_108.png", "c6_ma_109.png"]], "pn": [["c0_pn_33.png", "c0_pn_34.png"], ["c1_pn_33.png", "c1_pn_34.png"], ["c2_pn_33.png", "c2_pn_34.png"], ["c3_pn_33.png", "c3_pn_34.png"], ["c4_pn_33.png", "c4_pn_34.png"], ["c5_pn_33.png", "c5_pn_34.png"], ["c6_pn_33.png", "c6_pn_34.png"]], "pa": [["c0_pa_110.png", "c0_pa_111.png"], ["c1_pa_110.png", "c1_pa_111.png"], ["c2_pa_110.png", "c2_pa_111.png"], ["c3_pa_110.png", "c3_pa_111.png"], ["c4_pa_110.png", "c4_pa_111.png"], ["c5_pa_110.png", "c5_pa_111.png"], ["c6_pa_110.png", "c6_pa_111.png"]]};          // SETS.mn / ma / pn / pa [colourIndex] -> image list
        const COLOR_COUNT = SETS.mn.length;
        const DEFAULT_COLOR = 3;
        const PREF_KEY = 'simple_dot_minute_colour';
        const PREF_FILE = 'simple_dot_colour.dat';

        const BIG = ["3.png","4.png","5.png","6.png","7.png","8.png","9.png","10.png","11.png","12.png"];
        const SEC = ["23.png","24.png","25.png","26.png","27.png","28.png","29.png","30.png","31.png","32.png"];
        const SMALL_W = ["55.png","56.png","57.png","58.png","59.png","60.png","61.png","62.png","63.png","64.png"];
        const SMALL_G = ["35.png","36.png","37.png","38.png","39.png","40.png","41.png","42.png","43.png","44.png"];
        const WEEK = ["lbl_mon.png", "lbl_tue.png", "lbl_wed.png", "lbl_thu.png", "lbl_fri.png", "lbl_sat.png", "lbl_sun.png"];
        const MONTHS = ["lbl_jan.png", "lbl_feb.png", "lbl_mar.png", "lbl_apr.png", "lbl_may.png", "lbl_jun.png", "lbl_jul.png", "lbl_aug.png", "lbl_sep.png", "lbl_oct.png", "lbl_nov.png", "lbl_dec.png"];
        const AOD_H = ["90.png","91.png","92.png","93.png","94.png","95.png","96.png","97.png","98.png","99.png"];

        const WORDS = {"d": ["w_d.png", 21], "h": ["w_h.png", 21], "left": ["w_left.png", 94], "learning": ["w_learning.png", 356], "charging": ["w_charging.png", 202]};        // key -> [image, width]
        const BAT_D = ["76.png","77.png","78.png","79.png","80.png","81.png","82.png","83.png","84.png","85.png"];
        const BAT_KEYS = ['sd_bat_v', 'sd_bat_last', 'sd_bat_lastT', 'sd_bat_seg', 'sd_bat_segT', 'sd_bat_rate', 'sd_bat_riseT'];
        const BAT_FILE = 'simple_dot_battery.dat';
        const POPUP_MS = 5000;

        let colorIndex = DEFAULT_COLOR;
        let minuteN = [], minuteA = [], ampmN = [], ampmA = [];
        let yearDigits = [];
        let timeSensor = null;
        let batSensor = null;
        let batteryText = null;
        let popupImgs = [];
        let popupTimer = null;
        // battery history: levels in %, times in minutes since 1970, rate in %/hour x1000
        let bat = { last: -1, lastT: 0, seg: -1, segT: 0, rate: 0, riseT: 0 };

        // ---------- colour preference (SysPro + file backup) ----------
        function loadColor() {
            let v;
            try { v = hmFS.SysProGetInt(PREF_KEY); } catch (e) { v = undefined; }
            if (typeof v === 'number' && v >= 1 && v <= COLOR_COUNT) return v - 1;
            try {
                const [st, err] = hmFS.stat(PREF_FILE);
                if (err === 0 && st && st.size >= 4) {
                    const buf = new Int32Array(1);
                    const fd = hmFS.open(PREF_FILE, hmFS.O_RDONLY);
                    hmFS.read(fd, buf.buffer, 0, 4);
                    hmFS.close(fd);
                    const f = buf[0];
                    if (f >= 1 && f <= COLOR_COUNT) {
                        try { hmFS.SysProSetInt(PREF_KEY, f); } catch (e) {}
                        return f - 1;
                    }
                }
            } catch (e) {}
            return DEFAULT_COLOR;
        }
        function saveColor(i) {
            try { hmFS.SysProSetInt(PREF_KEY, i + 1); } catch (e) {}
            try {
                const buf = new Int32Array([i + 1]);
                const fd = hmFS.open(PREF_FILE, hmFS.O_WRONLY | hmFS.O_CREAT | hmFS.O_TRUNC);
                hmFS.write(fd, buf.buffer, 0, 4);
                hmFS.close(fd);
            } catch (e) {}
        }
        function applyColor() {
            for (let i = 0; i < COLOR_COUNT; i++) {
                const on = i === colorIndex;
                minuteN[i].setProperty(hmUI.prop.VISIBLE, on);
                minuteA[i].setProperty(hmUI.prop.VISIBLE, on);
                ampmN[i].setProperty(hmUI.prop.VISIBLE, on);
                ampmA[i].setProperty(hmUI.prop.VISIBLE, on);
            }
        }
        function nextColor() {
            colorIndex = (colorIndex + 1) % COLOR_COUNT;
            applyColor();
            saveColor(colorIndex);
        }

        // ---------- 4-digit year ----------
        function updateYear() {
            let y = 0;
            try { y = timeSensor.year; } catch (e) {}
            if (!(y >= 1000 && y <= 9999)) y = new Date().getFullYear();
            const s = String(y);
            for (let i = 0; i < 4; i++) yearDigits[i].setProperty(hmUI.prop.SRC, SMALL_G[Number(s[i])]);
        }


        // ---------- battery time-left estimate ----------
        function nowMin() {
            let ms = 0;
            try { ms = timeSensor.utc; } catch (e) {}
            if (!(ms > 0)) ms = Date.now();
            return Math.floor(ms / 60000);
        }
        function batLevel() {
            let v = -1;
            try { v = batSensor.current; } catch (e) {}
            return (typeof v === 'number' && v >= 0 && v <= 100) ? v : -1;
        }
        function saveBat() {
            const vals = [1, bat.last, bat.lastT, bat.seg, bat.segT, bat.rate, bat.riseT];
            try { for (let i = 0; i < vals.length; i++) hmFS.SysProSetInt(BAT_KEYS[i], vals[i]); } catch (e) {}
            try {
                const buf = new Int32Array(vals);
                const fd = hmFS.open(BAT_FILE, hmFS.O_WRONLY | hmFS.O_CREAT | hmFS.O_TRUNC);
                hmFS.write(fd, buf.buffer, 0, buf.length * 4);
                hmFS.close(fd);
            } catch (e) {}
        }
        function setBat(v) {
            bat = { last: v[1], lastT: v[2], seg: v[3], segT: v[4], rate: v[5], riseT: v[6] };
        }
        function loadBat() {
            try {
                if (hmFS.SysProGetInt(BAT_KEYS[0]) === 1) {
                    setBat(BAT_KEYS.map(k => hmFS.SysProGetInt(k)));
                    return;
                }
            } catch (e) {}
            try {
                const [st, err] = hmFS.stat(BAT_FILE);
                if (err === 0 && st && st.size >= 28) {
                    const buf = new Int32Array(7);
                    const fd = hmFS.open(BAT_FILE, hmFS.O_RDONLY);
                    hmFS.read(fd, buf.buffer, 0, 28);
                    hmFS.close(fd);
                    if (buf[0] === 1) {
                        setBat(Array.from(buf));
                        try { for (let i = 0; i < 7; i++) hmFS.SysProSetInt(BAT_KEYS[i], buf[i]); } catch (e) {}
                    }
                }
            } catch (e) {}
        }
        // a discharge segment runs from the last charge to now; when a new charge starts,
        // a long enough finished segment updates the learned drain rate
        function closeSegment() {
            const d = bat.seg - bat.last;
            const hrs = (bat.lastT - bat.segT) / 60;
            if (d >= 5 && hrs >= 6) {
                const r = Math.round(d / hrs * 1000);
                bat.rate = bat.rate > 0 ? Math.round((bat.rate + r) / 2) : r;
            }
        }
        function sampleBattery() {
            const lvl = batLevel();
            if (lvl < 0) return;
            const now = nowMin();
            if (bat.lastT <= 0 || bat.last < 0 || now < bat.lastT) {   // first run or clock moved back
                bat.last = lvl; bat.lastT = now; bat.seg = lvl; bat.segT = now; bat.riseT = 0;
                saveBat();
                return;
            }
            // count a rise as charging if it is 2% or more, or reaches 100% (ignores 1% wobbles)
            if (lvl >= bat.last + 2 || (lvl > bat.last && lvl === 100)) {
                closeSegment();
                bat.riseT = (now - bat.lastT <= 10) ? now : 0;     // "charging" only when seen live
                bat.last = lvl; bat.lastT = now; bat.seg = lvl; bat.segT = now;
                saveBat();
            } else if (lvl < bat.last) {
                bat.last = lvl; bat.lastT = now; bat.riseT = 0;
                saveBat();
            } else if (lvl === 100 && bat.seg === 100 && bat.last === 100 && now - bat.segT >= 10) {
                bat.segT = now; bat.lastT = now;                  // still full (on the charger): count from when it leaves 100%
                saveBat();
            }
        }
        // returns {charging:true} | {learning:true} | {hours:n}
        function estimate() {
            const lvl = batLevel();
            const now = nowMin();
            if (lvl < 0) return { learning: true };
            if (bat.riseT > 0 && now - bat.riseT < 20) return { charging: true };
            const d = bat.seg - lvl;
            const hrs = (now - bat.segT) / 60;
            const learned = bat.rate > 0 ? bat.rate / 1000 : 0;
            let cur = 0;
            if (d >= 2 && hrs >= 2) cur = d / hrs;
            let r = 0;
            if (cur > 0 && learned > 0) {
                const w = Math.min(1, d / 10);
                r = w * cur + (1 - w) * learned;
            } else if (learned > 0) {
                r = learned;
            } else if (d >= 3 && hrs >= 3) {
                r = cur;
            }
            if (!(r > 0)) return { learning: true };
            return { hours: lvl / r };
        }
        // compact so it fits the larger font: "13d 20h left", "9h left"
        function popupTokens(e) {
            if (e.charging) return [['w', 'charging']];
            if (e.learning) return [['w', 'learning']];
            let total = Math.max(1, Math.round(e.hours));
            let days = Math.floor(total / 24), hrs = total % 24;
            if (days > 99) { days = 99; hrs = 0; }
            const t = [];
            if (days > 0) t.push(['n', String(days)], ['u', 'd']);
            if (hrs > 0 || days === 0) t.push(['n', String(hrs)], ['u', 'h']);
            t.push(['w', 'left']);
            return t;
        }
        function hidePopup() {
            if (popupTimer) { try { timer.stopTimer(popupTimer); } catch (e) {} popupTimer = null; }
            for (let i = 0; i < popupImgs.length; i++) popupImgs[i].setProperty(hmUI.prop.VISIBLE, false);
            if (batteryText) batteryText.setProperty(hmUI.prop.VISIBLE, true);
        }
        function showPopup() {
            sampleBattery();
            const tokens = popupTokens(estimate());
            // lay out right-to-left so the line ends on the shared right edge
            const items = [];
            let x = L.popup.right;
            for (let i = tokens.length - 1; i >= 0; i--) {
                const [kind, val] = tokens[i];
                if (kind === 'w' || kind === 'u') {
                    const [src, w] = WORDS[val];
                    x -= w;
                    items.push({ src, x, y: L.popup.word_y, w, h: L.popup.word_h });
                } else {
                    for (let j = val.length - 1; j >= 0; j--) {
                        x -= L.popup.dig_w;
                        items.push({ src: BAT_D[Number(val[j])], x, y: L.popup.dig_y, w: L.popup.dig_w, h: L.popup.dig_h });
                    }
                }
                // a unit letter sits right after its number; between two words add the
                // blank that digit images carry themselves, so every space looks the same
                const prev = i > 0 ? tokens[i - 1][0] : 'w';
                if (kind === 'u' && prev === 'n') x -= L.popup.unit_gap;
                else if (kind !== 'n' && prev !== 'n') x -= L.popup.gap_ww;
                else x -= L.popup.gap;
            }
            for (let i = 0; i < popupImgs.length; i++) {
                const it = items[i];
                if (it) {
                    popupImgs[i].setProperty(hmUI.prop.MORE, { x: it.x, y: it.y, w: it.w, h: it.h, src: it.src });
                    popupImgs[i].setProperty(hmUI.prop.VISIBLE, true);
                } else {
                    popupImgs[i].setProperty(hmUI.prop.VISIBLE, false);
                }
            }
            if (batteryText) batteryText.setProperty(hmUI.prop.VISIBLE, false);
            if (popupTimer) { try { timer.stopTimer(popupTimer); } catch (e) {} }
            popupTimer = timer.createTimer(POPUP_MS, 2147483647, function () { hidePopup(); }, {});
        }
        function toggleBatteryPopup() {
            if (popupTimer) hidePopup(); else showPopup();
        }

        __$$module$$__.module = DeviceRuntimeCore.WatchFace({
            init_view() {
            timeSensor = hmSensor.createSensor(hmSensor.id.TIME);
            batSensor = hmSensor.createSensor(hmSensor.id.BATTERY);
            colorIndex = loadColor();
            loadBat();
            sampleBattery();
            try { batSensor.addEventListener(hmSensor.event.CHANGE, function () { sampleBattery(); }); } catch (e) {}

            console.log('Watch_Face.ScreenNormal');
            hmUI.createWidget(hmUI.widget.IMG, {
              x: 0, y: 0, w: L.bg[2], h: L.bg[3],
              src: '2.png',
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            hmUI.createWidget(hmUI.widget.TEXT_IMG, {
              x: L.bio[0], y: L.bio[2], w: L.bio[1], h: L.small_h,
              font_array: SMALL_W,
              padding: false, h_space: 0,
              unit_sc: '179.png', unit_tc: '179.png', unit_en: '179.png',
              align_h: hmUI.align.RIGHT,
              type: hmUI.data_type.BIO_CHARGE,
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            hmUI.createWidget(hmUI.widget.TEXT_IMG, {
              x: L.hr[0], y: L.hr[2], w: L.hr[1], h: L.small_h,
              font_array: SMALL_W,
              padding: false, h_space: 0,
              align_h: hmUI.align.RIGHT,
              type: hmUI.data_type.HEART,
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            hmUI.createWidget(hmUI.widget.IMG, {
              x: L.heart[0], y: L.heart[1],
              src: 'heart_red.png',
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            // hours + seconds (white)
            hmUI.createWidget(hmUI.widget.IMG_TIME, {
              hour_startX: L.hour[0], hour_startY: L.hour[1],
              hour_array: BIG,
              hour_zero: 1, hour_space: L.hm_space, hour_angle: 0,
              hour_align: hmUI.align.LEFT,

              second_startX: L.second[0], second_startY: L.second[1],
              second_array: SEC,
              second_zero: 1, second_space: L.sec_space, second_angle: 0,
              second_follow: 0,
              second_align: hmUI.align.LEFT,

              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            // minutes + am/pm, one widget per colour; only the chosen one is visible
            for (let i = 0; i < COLOR_COUNT; i++) {
              minuteN.push(hmUI.createWidget(hmUI.widget.IMG_TIME, {
                minute_startX: L.minute[0], minute_startY: L.minute[1],
                minute_array: SETS.mn[i],
                minute_zero: 1, minute_space: L.hm_space, minute_angle: 0,
                minute_follow: 0,
                minute_align: hmUI.align.LEFT,
                show_level: hmUI.show_level.ONLY_NORMAL,
              }));
              ampmN.push(hmUI.createWidget(hmUI.widget.IMG_TIME, {
                am_x: L.ampm[0], am_y: L.ampm[1],
                am_sc_path: SETS.pn[i][0], am_en_path: SETS.pn[i][0],
                pm_x: L.ampm[0], pm_y: L.ampm[1],
                pm_sc_path: SETS.pn[i][1], pm_en_path: SETS.pn[i][1],
                show_level: hmUI.show_level.ONLY_NORMAL,
              }));
            }

            // date line: drawn after the clock so letters that hang below the line (j, p, y, g) sit on top
            hmUI.createWidget(hmUI.widget.IMG_WEEK, {
              x: L.week[0], y: L.week[1],
              week_en: WEEK, week_tc: WEEK, week_sc: WEEK,
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            hmUI.createWidget(hmUI.widget.IMG_DATE, {
              day_startX: L.day[0], day_startY: L.day[1],
              day_sc_array: SMALL_W, day_tc_array: SMALL_W, day_en_array: SMALL_W,
              day_zero: 1, day_space: 0,
              day_align: hmUI.align.LEFT,
              day_is_character: false,
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            hmUI.createWidget(hmUI.widget.IMG_DATE, {
              month_startX: L.month[0], month_startY: L.month[1],
              month_sc_array: MONTHS, month_tc_array: MONTHS, month_en_array: MONTHS,
              month_zero: 0, month_space: 0,
              month_align: hmUI.align.LEFT,
              month_is_character: true,
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            // year as four separate digits (yyyy)
            for (let i = 0; i < 4; i++) {
              yearDigits.push(hmUI.createWidget(hmUI.widget.IMG, {
                x: L.year[0] + i * L.dig_w, y: L.year[1],
                src: SMALL_G[0],
                show_level: hmUI.show_level.ONLY_NORMAL,
              }));
            }
            updateYear();

            hmUI.createWidget(hmUI.widget.TEXT_IMG, {
              x: L.step[0], y: L.step[2], w: L.step[1], h: L.step_h,
              font_array: ["65.png","66.png","67.png","68.png","69.png","70.png","71.png","72.png","73.png","74.png"],
              padding: false, h_space: 0,
              align_h: hmUI.align.RIGHT,
              type: hmUI.data_type.STEP,
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            hmUI.createWidget(hmUI.widget.IMG, {
              x: L.step_icon[0], y: L.step_icon[1],
              src: '75.png',
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            batteryText = hmUI.createWidget(hmUI.widget.TEXT_IMG, {
              x: L.batt[0], y: L.batt[2], w: L.batt[1], h: L.bat_h,
              font_array: ["76.png","77.png","78.png","79.png","80.png","81.png","82.png","83.png","84.png","85.png"],
              padding: false, h_space: 0,
              unit_sc: '178.png', unit_tc: '178.png', unit_en: '178.png',
              align_h: hmUI.align.RIGHT,
              type: hmUI.data_type.BATTERY,
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            hmUI.createWidget(hmUI.widget.TEXT_IMG, {
              x: L.temp[0], y: L.temp[2], w: L.temp[1], h: L.bat_h,
              font_array: ["76.png","77.png","78.png","79.png","80.png","81.png","82.png","83.png","84.png","85.png"],
              padding: false, h_space: 0,
              unit_sc: '89.png', unit_tc: '89.png', unit_en: '89.png',
              negative_image: '88.png',
              invalid_image: '87.png',
              align_h: hmUI.align.RIGHT,
              type: hmUI.data_type.WEATHER_CURRENT,
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            hmUI.createWidget(hmUI.widget.IMG_LEVEL, {
              x: L.weather[0], y: L.weather[1],
              image_array: ["134.png","135.png","136.png","137.png","138.png","139.png","140.png","141.png","142.png","143.png","144.png","145.png","146.png","147.png","148.png","149.png","150.png","151.png","152.png","153.png","154.png","155.png","156.png","157.png","158.png","159.png","160.png","161.png","162.png"],
              image_length: 29,
              type: hmUI.data_type.WEATHER_CURRENT,
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            console.log('Watch_Face.ScreenAOD');

            hmUI.createWidget(hmUI.widget.IMG_TIME, {
              hour_startX: L.hour[0], hour_startY: L.hour[1],
              hour_array: AOD_H,
              hour_zero: 1, hour_space: L.hm_space, hour_angle: 0,
              hour_align: hmUI.align.LEFT,
              show_level: hmUI.show_level.ONLY_AOD,
            });

            for (let i = 0; i < COLOR_COUNT; i++) {
              minuteA.push(hmUI.createWidget(hmUI.widget.IMG_TIME, {
                minute_startX: L.minute[0], minute_startY: L.minute[1],
                minute_array: SETS.ma[i],
                minute_zero: 1, minute_space: L.hm_space, minute_angle: 0,
                minute_follow: 0,
                minute_align: hmUI.align.LEFT,
                show_level: hmUI.show_level.ONLY_AOD,
              }));
              ampmA.push(hmUI.createWidget(hmUI.widget.IMG_TIME, {
                am_x: L.aod_ampm[0], am_y: L.aod_ampm[1],
                am_sc_path: SETS.pa[i][0], am_en_path: SETS.pa[i][0],
                pm_x: L.aod_ampm[0], pm_y: L.aod_ampm[1],
                pm_sc_path: SETS.pa[i][1], pm_en_path: SETS.pa[i][1],
                show_level: hmUI.show_level.ONLY_AOD,
              }));
            }
            applyColor();

            // pool of images for the battery "time left" line (hidden until tapped)
            for (let i = 0; i < 8; i++) {
              const im = hmUI.createWidget(hmUI.widget.IMG, {
                x: 0, y: L.popup.dig_y, src: BAT_D[0],
                show_level: hmUI.show_level.ONLY_NORMAL,
              });
              im.setProperty(hmUI.prop.VISIBLE, false);
              popupImgs.push(im);
            }

            // tap the battery line to show the estimated time left for 5 seconds
            hmUI.createWidget(hmUI.widget.BUTTON, {
              x: L.bat_tap[0], y: L.bat_tap[1], w: L.bat_tap[2], h: L.bat_tap[3],
              text: '',
              normal_src: '0_Empty.png',
              press_src: '0_Empty.png',
              click_func: () => { toggleBatteryPopup(); },
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            // tap anywhere on the clock to switch the minute colour
            hmUI.createWidget(hmUI.widget.BUTTON, {
              x: L.tap[0], y: L.tap[1], w: L.tap[2], h: L.tap[3],
              text: '',
              normal_src: '0_Empty.png',
              press_src: '0_Empty.png',
              click_func: () => { nextColor(); },
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            hmUI.createWidget(hmUI.widget.WIDGET_DELEGATE, {
              resume_call: function () {
                updateYear();
                applyColor();
                hidePopup();
                sampleBattery();
              },
            });
            },
            onInit() {
                logger.log('index page.js on init invoke');
            },
            build() {
                this.init_view();
                logger.log('index page.js on ready invoke');
            },
            onDestroy() {
                logger.log('index page.js on destroy invoke');
            }
        });
        ;
    })();
} catch (e) {
    console.log('Mini Program Error', e);
    e && e.stack && e.stack.split(/\n/).forEach(i => console.log('error stack', i));
    ;
}
