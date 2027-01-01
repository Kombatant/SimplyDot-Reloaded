    /*
    ** Watch_Face_Editor tool v 18.0
    ** watchface js version v2.1.1
    ** Copyright © SashaCX75. All Rights Reserved
    ** SimplyDot Reloaded v1.4.9 (Bip Max): colour switching, one-line date (ddd dd mmm yyyy), larger clock, red heart,
    ** dotted globe that follows the weather location, city name and °c/°f switch on the weather line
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

        const L = {"bg": [0, 0, 432, 514], "batt": [301, 113, 86], "week": [46, 140], "day": [135, 136], "month": [209, 140], "year": [298, 136], "dig_w": 29, "hour": [19, 176], "minute": [178, 176], "ampm": [345, 174], "second": [345, 232], "aod_ampm": [345, 185], "hm_space": -13, "sec_space": -6, "step": [113, 174, 292], "step_icon": [301, 292], "temp": [215, 153, 342], "weather": [372, 343], "hr": [281, 87, 392], "heart": [372, 392], "bio": [152, 113, 392], "small_h": 37, "bat_h": 37, "step_h": 37, "popup": {"right": 414, "dig_y": 86, "dig_w": 29, "word_y": 90, "gap": 16, "gap_ww": 20, "unit_gap": 3, "dig_h": 37, "word_h": 38}, "bat_tap": [224, 78, 202, 52], "tap": [13, 178, 407, 108], "weather_tap": [13, 336, 406, 52]};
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

        const WORDS = {"d": ["w_d.png", 21], "h": ["w_h.png", 21], "left": ["w_left.png", 94], "learning": ["w_learning.png", 356], "charging": ["w_charging.png", 202], "total": ["w_total.png", 118]};        // key -> [image, width]
        const BAT_D = ["76.png","77.png","78.png","79.png","80.png","81.png","82.png","83.png","84.png","85.png"];
        const BAT_KEYS = ['sd_bat_v', 'sd_bat_last', 'sd_bat_lastT', 'sd_bat_seg', 'sd_bat_segT', 'sd_bat_rate', 'sd_bat_riseT'];
        const BAT_FILE = 'simple_dot_battery.dat';
        const POPUP_MS = 5000;
        const ICONS = { bolt: ['178.png', 26] };     // key -> [image, width]
        const BAT_ICON = ['bat_1.png', 'bat_2.png', 'bat_3.png', 'bat_4.png'];   // 1-4 inner rows lit
        const BAT_ICON_X = L.batt[0] + L.batt[1] - ICONS.bolt[1];   // where the number's blank unit sits (388)
        const BT_OFF = { src: 'bt_off.png', w: 40, gap: 10 };       // "phone not connected", at the right end of the top line
        const BT_SHIFT = BT_OFF.w + BT_OFF.gap;                     // how far the rest of the line moves left for it
        const CHARGE_CHECK_MS = 60000;  // while charging, look again this often so the line ends on time

        let colorIndex = DEFAULT_COLOR;
        let minuteN = [], minuteA = [], ampmN = [], ampmA = [];
        let yearDigits = [];
        let timeSensor = null;
        let batSensor = null;
        let batteryText = [];           // the battery number: [usual place, moved left for the bluetooth icon]
        let batteryIcon = [];           // the battery after the number, filled by level; same two places
        let btIcon = null;
        let btOff = false;              // true while the watch has no connection to the phone
        let popupImgs = [];
        let popupTimer = null;
        let popupShown = null;          // tokens the popup is showing, to redraw it when the connection changes
        let popupTotal = null;          // tokens for the "total" step while it is still to come, else null
        let chargeImgs = [];            // the "charging 76 (bolt)" line, shown instead of the battery line
        let chargeTimer = null;
        let seenT = 0;                  // when the battery was last sampled (minutes), this run only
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
            recolorGlobe();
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
            const seen = Math.max(bat.lastT, seenT);              // last time the level was looked at
            seenT = now;
            if (bat.lastT <= 0 || bat.last < 0 || now < bat.lastT) {   // first run or clock moved back
                bat.last = lvl; bat.lastT = now; bat.seg = lvl; bat.segT = now; bat.riseT = 0;
                saveBat();
                return;
            }
            // count a rise as charging if it is 2% or more, or reaches 100% (ignores 1% wobbles)
            if (lvl >= bat.last + 2 || (lvl > bat.last && lvl === 100)) {
                closeSegment();
                bat.riseT = (now - seen <= 10) ? now : 0;           // "charging" only when seen live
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
        // the watch gives watch faces no charging signal: a live rise counts as charging for 20 minutes
        function isCharging() {
            const now = nowMin();
            return bat.riseT > 0 && now >= bat.riseT && now - bat.riseT < 20;
        }
        // returns {charging:true} | {learning:true} | {hours:n, since:n} (since = hours since the last charge)
        function estimate() {
            const lvl = batLevel();
            const now = nowMin();
            if (lvl < 0) return { learning: true };
            if (isCharging()) return { charging: true };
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
            return { hours: lvl / r, since: Math.max(0, hrs) };
        }
        // compact so it fits the larger font: "13d 20h left", "9h left"
        function durationTokens(hours) {
            let total = Math.max(1, Math.round(hours));
            let days = Math.floor(total / 24), hrs = total % 24;
            if (days > 99) { days = 99; hrs = 0; }
            const t = [];
            if (days > 0) t.push(['n', String(days)], ['u', 'd']);
            if (hrs > 0 || days === 0) t.push(['n', String(hrs)], ['u', 'h']);
            return t;
        }
        function popupTokens(e) {
            if (e.charging) return [['w', 'charging']];
            if (e.learning) return [['w', 'learning']];
            return durationTokens(e.hours).concat([['w', 'left']]);
        }
        // whole charge: time since the last charge plus the time left, "total 17d 6h"
        function totalTokens(e) {
            if (!(e.hours > 0)) return null;
            return [['w', 'total']].concat(durationTokens(e.since + e.hours));
        }
        function stopPopupTimer() {
            if (popupTimer) { try { timer.stopTimer(popupTimer); } catch (e) {} popupTimer = null; }
        }
        // one-shot timer: a huge period, stopped when it fires
        function popupAfter(ms, fn) {
            stopPopupTimer();
            popupTimer = timer.createTimer(ms, 2147483647, function () { stopPopupTimer(); fn(); }, {});
        }
        function hidePopup() {
            stopPopupTimer();
            popupTotal = null;
            for (let i = 0; i < popupImgs.length; i++) popupImgs[i].setProperty(hmUI.prop.VISIBLE, false);
            updateBatteryLine();
        }
        // the top line: "76 (battery)" from the system, or "charging 76 (bolt)" drawn by us
        function updateBatteryLine() {
            const lvl = batLevel();
            const charging = lvl >= 0 && isCharging();
            if (charging && popupTimer) {               // started charging while the popup was up
                stopPopupTimer();
                popupTotal = null;
                for (let i = 0; i < popupImgs.length; i++) popupImgs[i].setProperty(hmUI.prop.VISIBLE, false);
            }
            if (charging && !chargeTimer) {
                try { chargeTimer = timer.createTimer(CHARGE_CHECK_MS, CHARGE_CHECK_MS, function () { updateBatteryLine(); }, {}); } catch (e) {}
            } else if (!charging && chargeTimer) {
                try { timer.stopTimer(chargeTimer); } catch (e) {}
                chargeTimer = null;
            }
            if (popupTimer) return;                     // the popup owns the line for now
            if (charging) layoutLine([['w', 'charging'], ['n', String(lvl)], ['i', 'bolt']], chargeImgs);
            else for (let i = 0; i < chargeImgs.length; i++) chargeImgs[i].setProperty(hmUI.prop.VISIBLE, false);
            if (lvl >= 0) for (let i = 0; i < batteryIcon.length; i++) batteryIcon[i].setProperty(hmUI.prop.SRC, BAT_ICON[batIconIndex(lvl)]);
            showBatteryNumber(!charging);
        }
        // never empty, so it can't be read as a 0: one row below 38%, then a row per 25%
        function batIconIndex(lvl) {
            return lvl >= 88 ? 3 : lvl >= 63 ? 2 : lvl >= 38 ? 1 : 0;
        }
        function showBatteryNumber(on) {
            for (let i = 0; i < batteryText.length; i++) {
                const here = on && i === (btOff ? 1 : 0);
                batteryText[i].setProperty(hmUI.prop.VISIBLE, here);
                batteryIcon[i].setProperty(hmUI.prop.VISIBLE, here);
            }
        }
        // ---------- phone connection ----------
        // Only a clear "not connected" counts: if the watch can't tell, the line stays as it is when connected.
        function isBtOff(status) {
            return status === false || status === 0;
        }
        function readConnection() {
            try { return isBtOff(hmBle.connectStatus()); } catch (e) { return false; }
        }
        function onConnection(off) {
            if (off === btOff) return;
            btOff = off;
            if (btIcon) btIcon.setProperty(hmUI.prop.VISIBLE, off);
            if (popupTimer && popupShown) layoutLine(popupShown, popupImgs);
            updateBatteryLine();
        }
        function onBattery() {
            sampleBattery();
            updateBatteryLine();
        }
        // tap: time left for 5 s, then the total for 5 s (skipped while learning), then the battery
        function showPopup() {
            const e = estimate();
            drawPopup(popupTokens(e));
            popupTotal = totalTokens(e);
            popupAfter(POPUP_MS, function () { if (popupTotal) showTotal(); else hidePopup(); });
        }
        function showTotal() {
            const t = popupTotal;
            popupTotal = null;
            drawPopup(t);
            popupAfter(POPUP_MS, hidePopup);
        }
        function drawPopup(tokens) {
            popupShown = tokens;
            layoutLine(tokens, popupImgs);
            for (let i = 0; i < chargeImgs.length; i++) chargeImgs[i].setProperty(hmUI.prop.VISIBLE, false);
            showBatteryNumber(false);
        }
        // tokens: ['w', word] | ['u', unit letter] | ['n', digits] | ['i', icon]; imgs: the pool to draw with
        function layoutLine(tokens, imgs) {
            // lay out right-to-left so the line ends on the shared right edge, or before the bluetooth icon
            const items = [];
            let x = L.popup.right - (btOff ? BT_SHIFT : 0);
            for (let i = tokens.length - 1; i >= 0; i--) {
                const [kind, val] = tokens[i];
                if (kind === 'w' || kind === 'u') {
                    const [src, w] = WORDS[val];
                    x -= w;
                    items.push({ src, x, y: L.popup.word_y, w, h: L.popup.word_h });
                } else if (kind === 'i') {
                    const [src, w] = ICONS[val];
                    x -= w;
                    items.push({ src, x, y: L.popup.dig_y, w, h: L.popup.dig_h });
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
                else if (kind === 'i' && prev === 'n') {}    // icon right after the number, as the battery line has it
                else if (kind !== 'n' && prev !== 'n') x -= L.popup.gap_ww;
                else x -= L.popup.gap;
            }
            for (let i = 0; i < imgs.length; i++) {
                const it = items[i];
                if (it) {
                    imgs[i].setProperty(hmUI.prop.MORE, { x: it.x, y: it.y, w: it.w, h: it.h, src: it.src });
                    imgs[i].setProperty(hmUI.prop.VISIBLE, true);
                } else {
                    imgs[i].setProperty(hmUI.prop.VISIBLE, false);
                }
            }
        }
        // a tap during the time left skips to the total; a tap during the total goes back to the battery.
        // While charging the line already says so, and a tap does nothing.
        function toggleBatteryPopup() {
            if (!popupTimer) {
                onBattery();
                if (!isCharging()) showPopup();
            }
            else if (popupTotal) showTotal();
            else hidePopup();
        }

        // ---------- dotted globe that follows your location ----------
        // The weather city is looked up in geo_NNN.txt (GeoNames), the globe is turned so that place
        // sits under the marker at (px, py), and land dots are drawn as runs cut from 55-dot strip images.
        // Sea dots are one fixed image. Land near the marker uses the minute colour, the rest is grey;
        // three shades darken towards the rim. Bucket count and geometry must match tools/build_globe.py.
        const GLOBE = { cx: 150, cy: 520, r: 234, px: 110, py: 420, cell: 7, row0: 41, row1: 72, cols: 55, near: 126, pool: 240 };
        const GEO_BUCKETS = 128;
        const GEO_KEYS = ['sd_geo_v', 'sd_geo_h', 'sd_geo_lat', 'sd_geo_lon'];
        const GEO_FILE = 'simple_dot_geo.dat';
        const GEO_MASK = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADP//8BCf///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJ////x////////AAAAAAAAAAAOAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAA////5////////4AAAAAQgAAD5/wAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAGA///+A////////AAAAB//wAAAAAAAAAAP8gAAAAAAAAAAAAAAAAAAAAAAAOH7n//5////////4AAAAB/8AAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAAccIh5P/A/////////AAAAAPHAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAD/jG9///AP///////9AAAAACAAAAAAAT4AAAAn/+AAAAAAAAAAAAAAAAAAAAAf/7/z/8AAAf//////AAAAAAAAAAAAH8AAAB////AAAB/sAAAAAAAAAAAAAAPA4AA7/8AAAH/////+AAAAAAAAAAAAfAAAAP///+AAAAIAAAAAAAAAAAAAAAf+AYe+f/gAAD/////8AAAAAAAAAAAB4ACAP/////+HwAOAAAAAAAAAAAAAAA//+4/Y//4AAD/////wAAAAAAAAAAADwAHl////////4Af+AAAAAwAAAAAAAAOf/8O4///gAD/////wAAAAAAAAAAADwAf/////////8///gAAABAAAf/wAACAP//B8f//8AB////+wAAAAAAD/gAAAYAfv/////////////8AAAAAB///+H//n//n/D//+AB3////AAAAAAB//8AAQA+fv///////////////v+wAP////////f8H/zwf+AAf///4AAAAAAP///4MH///v/////////////////+AD/////////////4Z/4A///4AAAAAAAP///+M////v//////////////////8N/////////////wD/+A///wAQYAAAAf///+v///////////////////////4//////////////gf+YAf/+AA/8AAAA/8/+D///////////////////////BwP////////////7w//gAP/wAAf8AAAD/8//f//////////////////////+AOB////////////HIg/wAH/gAADAAAAP/z/////////////////////////+AAH///////////8Aw2PQAD/AAAAAAAA//H/////////////////////////+AAP///////////4AA/gAAB/AAAAAAAB/+H//////////////////////jv/AAAf///////////wAA/4QAAOAAAAAACB//n/////////////////////+A/4AAAA/7AH///////gAA/44AAAAAAAAAAB//g////////////////////++DwAAAAAn0AA///////4AA//4AAAAAAAABYA5+D///////////////////8AAHAAAAAADcAAP//////8AAf/+AAAAAAAAD8AC+m///////////////////wAAfgAAAAAMAAAH///////wCf/+AAAAAAAAA8AO+H///////////////////AAA/gAAAAB4AAAD////////A///AAAAAAAAB8AP4H//////////////////+AAB/AAAAAGAAAABf///////z///4AAAAAAAP/APz////////////////////AAA/AAAABQAAAABf///////x///8AAAAAAAPPA//////////////////////6AA8AAAAAAAAAAAn///////5///8AAAAAAAPfz//////////////////////+AA4AAAIAAAAAAAD///////////8AAAAAAAIfn//////////////////////7AAwAAAAAAAAAAAD///////////sAAAAAAAAef//////////////////////7ABAAAAAAAAAAAAB/////////+MPAAAAAAAAD///////////////////////7AAAAAAAAAAAAAAAf/////////wfgAAAAAAAf///////////////////////yAAAAAAAAAAAAAAAf/////////gfgAAAAAAAH///////////////////////iAAAAAAAAAAAAAAAP/////////5AAAAAAAAAD//////P/h//////////////DAAAAAAAAAAAAAAAP//////////AAAAAAAAAB/////H/+B/////////////+ECAAAAAAAAAAAAAAP////////+4AAAAAAAAAB//v/+AP+H/////////////8DAAAAAAAAAAAAAAAP////////wgAAAAAAAAH//jz/+AD+D/////////////4HwAAAAAAAAAAAAAAf////////gAAAAAAAAAH/4Fw/8AB/B////////////+APAAAAAAAAAAAAAAAP////////wAAAAAAAAAH/4E8f+Ph/g////////////8AIAAAAAAAAAAAAAAAP///////+AAAAAAAAAAH/gMPf////h///////////v4AMAAAAAAAAAAAAAAAP///////8AAAAAAAAAAH/AMCPP///g///////////ZwAMAAAAAAAAAAAAAAAH///////4AAAAAAAAAAH/AAGPP///g//////////8B4AcAAAAAAAAAAAAAAAH///////wAAAAAAAAAAH+AAYHn///g//////////+w4A4AAAAAAAAAAAAAAAD///////wAAAAAAAAAAAgf+ACHv//////////////g8D4AAAAAAAAAAAAAAAB///////4AAAAAAAAAAAh/+AAwE//////////////A8f4AAAAAAAAAAAAAAAB///////gAAAAAAAAAAB//+AAAA//////////////Ax/AAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAAD///AAAB//////////////gn8AAAAAAAAAAAAAAAAAH/////8AAAAAAAAAAAH///4OAB//////////////gDAAAAAAAAAAAAAAAAAAH/////4AAAAAAAAAAAP///8P4z//////////////wCAAAAAAAAAAAAAAAAAADf////4AAAAAAAAAAAP/////////////////////wAAAAAAAAAAAAAAAAAAAD///3gYAAAAAAAAAAAP/////////P///////////wAAAAAAAAAAAAAAAAAAAAv//AAYAAAAAAAAAAQ//////////n///////////wAAAAAAAAAAAAAAAAAAAB3/+AAcAAAAAAAAAAB///////9//j///////////gAAAAAAAAAAAAAAAAAAAAb/+AAMgAAAAAAAAAD///////8//w3//////////AAAAAAAAAAAAAAAAAAAAAJ/+AAEAAAAAAAAAAH///////+f/8b//////////AAAAAAAAAAAAAAAAAAAAAM/+AAAgAAAAAAAAAH///////+f/84Af///////+QAAAAAAAAAAAAAAAAAAAAGf8AAAAAAAAAAAAAP////////P//+AP///////4wAAAAAAAAAAAAAAAAAAAAAP8AA/EAAAAAAAAAf////////H///AH///////ggAAAAAAAAAAAAAAAAAAAAAP+A4DgAAAAAAAAAf////////n//+AD//+P//8AAAAAAAAAAAAAAAAAAAAAAAP+B4A8AAAAAAAAAf////////n//+AAf/4P/+IAAAAAAAAAAAAAAAgAAAAAAAH/B4AB4AAAAAAAAf////////h//8AAf/gH/8YAAAAAAAAAAAAAAAAAAAAAAAD/vwAj9AAAAAAAAP////////x//4AAf/AD/8QAQAAAAAAAAAAAAAAAAAAAAAA//wAAAAAAAAAAAP////////4//wAAf+AD/+AAwAAAAAAAAAAAAAAAAAAAAAAH/wAAACAAAAAAAf////////4/+AAAf8AD//AAwAAAAAAAAAAAAAAAAAAAAAABH/AAAAAAAAAAAf////////8f8AAAP4AAP/gAwAAAAAAAAAAAAAAAAAAAAAAAD/gAAAAAAAAAAf////////+fwAAAPwAAP/gA4AAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAAAAAAf/////////+AAAAHwAAP/wA8AAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAf/////////wAAAAHwAIN/gAWAAAAAAAAAAAAAAAAAAAAAAAADAD4AAAAAAAAP/////////wYAAAHwAAMfgAPAAAAAAAAAAAAAAAAAAAAAAAADgP/eAAAAAAAH//////////4AAADwAAIfABPAAAAAAAAAAAAAAAAAAAAAAAAByP/+AAAAAAAD//////////4AAAD4AAMEACNAAAAAAAAAAAAAAAAAAAAAAAAA9///gAAAAAAB//////////wAAABIAAMAAEHgAAAAAAAAAAAAAAAAAAAAAAAAM///wAAAAAAB//////////wAAAAMAAGAAAPgAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAf/////////gAAAAMAADAAMDAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAP/B///////gAAAAAABDgAeAAAAAAAAAAAAAAAAAAAAAAAAAAA////4AAAAAACAA///////AAAAAAAAzwA+AAAAAAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAAAAP/////+AAAAAAAAZwB8AAAAAAAAAAAAAAAAAAAAAAAAAAB////4AAAAAAAAAD/////8AAAAAAAAfwH8AIAAAAAAAAAAAAAAAAAAAAAAAAB////8AAAAAAAAAH/////4AAAAAAAAHwf+AYAAAAAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAAH/////gAAAAAAAAHwf8+YAAAAAAAAAAAAAAAAAAAAAADAH/////gAAAAAAAAH/////gAAAAAAAAD4f8ATwAAAAAAAAAAAAAAAAAAAAAAAH/////4AAAAAAAAH/////AAAAAAAAAD4f58BzAAAAAAAAAAAAAAAAAAAAAAAH/////+AAAAAAAAD////+AAAAAAAAAB+P5wA74AAAAAAAAAAAAAAAAAAAAAAH//////4AAAAAAAB////8AAAAAAAAAA8C54+f/AAAAAAAAAAAAAAAAAAAAAAH//////+AAAAAAAA////8AAAAAAAAAAcAB4AH/wYAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAA////8AAAAAAAAAAMABoAA/zwAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAA////8AAAAAAAAAAHsAAAI/8BAAAAAAAAAAAAAAAAAAAAD///////gAAAAAAAf///8AAAAAAAAAAB/AABA/8AAAAAAAAAAAAAAAAAAAAAB///////gAAAAAAAf///8AAAAAAAAAAAD//gAvMAUAAAAAAAAAAAAAAAAAAAB///////gAAAAAAAf///8AAAAAAAAAAAABiAAAHgCAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAf///+AAAAAAAAAAAAAEAACBgAAAAAAAAAAAAAAAAAAAAA//////+AAAAAAAAP///+AAAAAAAAAAAAAADiCAAAAAAAAAAAAAAAAAAAAAAAf/////8AAAAAAAAf///+AQAAAAAAAAAAAAD+CAAAAAAAQAAAAAAAAAAAAAAAP/////4AAAAAAAAf///+AwAAAAAAAAAAAAD+HAAAAAAAAAAAAAAAAAAAAAAAP/////4AAAAAAAA////+BwAAAAAAAAAAAB38HgAAAAAAAAAAAAAAAAAAAAAAH/////4AAAAAAAA////+D4AAAAAAAAAAAD/+HwAAAAAAAAAAAAAAAAAAAAAAB/////4AAAAAAAA////8PwAAAAAAAAAAAH//HwAABABAAAAAgAAAAAAAAAAAA/////4AAAAAAAB////wPwAAAAAAAAAAAP///wAAAAGAAAAAAAAAAAAAAAAAAf////4AAAAAAAA////gPgAAAAAAAAAAAP///4AAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAf//+APgAAAAAAAAAAAf///8AAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAf//+APgEAAAAAAAAAH////+AAIAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAP//+AfAAAAAAAAAAAf////+AAEAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAP///AfAAAAAAAAAAA//////gAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAAAAP///AfAAAAAAAAAAA//////gAAAAAAAAAAAAAAAAAAAAAAf///gAAAAAAAAAP//+AOAAAAAAAAAAB//////wAAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAH//4AEAAAAAAAAAAA//////4AAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAH//4AAAAAAAAAAAAB//////4AAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAH//4AAAAAAAAAAAAA//////8AAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAD//4AAAAAAAAAAAAA//////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAAAAAAB//gAAAAAAAAAAAAAf/////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAAAAAAB//gAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAA//AAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAA/+AAAAAAAAAAAAAAf/gP//4AAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAA/4AAAAAAAAAAAAAAf8AH//wAAAAAAAAAAAAAAAAAAAAAA///AAAAAAAAAAAAcAAAAAAAAAAAAAAAeAAF//gAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//gAABgAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAwAAAAAAAAAAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAQAAAAAAAAAAAAAAAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAA8AAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACYAAAAAAAAAAAAAAAAAD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAADwAAAAAAAAAAAAAAAAAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAHAAAAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAeAAAAAAAAAAAAAAAAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAP4AAAAAf//PgHj/wAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAH//+AAD//////////wAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAEB////8A////////////yAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAAAAHn////8D/////////////8AAAAAAAAAAAAAAAAAAAAM/+AAAAAAAABED+/nJ//////4//////////////+8AAAAAAAAAAAAAAAAAAAP/+AAAAAAAA/////////////x////////////////4AAAAAAAAAAAAABPAAAF5/AAAAAAAB/////////////v////////////////wAAAAAAAAABkAAB///v///AAAAAAAP/////////////////////////////+QAAAAAAAABj2/sAf/////+AAAAAAA//////////////////////////////4AAAAAAAC/////////////wAAAAAAf//////////////////////////////gAAAAAAB/////////////4AAAAAA////////////////////////////////gAAAAAD/////////////8AAAAAAf////////////////////////////////zgAAAAA/////////////AEAAD8A/////////////////////////////////+AAAAD4D////////////w7AAH+Az///////////////////////////////+AAAAAAAA////////////4AfA/gAf///////////////////////////////+AAAAAAB///////////////wAAA//////////////////////////////////AAAAAAAP//////////////8D////////////////////////////////////8AAAH////////////////////////////////////////////////////////+A//H/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////';
        const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

        let weatherSensor = null;
        let globeSea = null, globePin = null;
        let globeImgs = [];             // pool of strip images
        let globeCls = [];              // shade class shown by each pool image (0-2 colour, 3-5 grey)
        let globeShown = 0;             // pool images in use
        let globeColor = -1;            // minute colour the strips were drawn with
        let globeAt = null;             // [lat, lon] (tenths of a degree) currently drawn
        let dots = null;                // per-dot constants, filled once
        let maskVals = null;            // GEO_MASK decoded to 6-bit values
        let lastCity = null;            // weather city name + time zone last handled
        // location: h = hash of the city name it came from, lat/lon in tenths of a degree
        let geo = { ok: false, h: 0, lat: 0, lon: 0 };

        function isLand(lat, lon) {
            if (!maskVals) {
                maskVals = new Uint8Array(GEO_MASK.length);
                for (let k = 0; k < GEO_MASK.length; k++) maskVals[k] = B64.indexOf(GEO_MASK[k]);
            }
            let r = Math.floor(90 - lat), c = Math.floor(lon + 180);
            if (r < 0) r = 0; else if (r > 179) r = 179;
            c = ((c % 360) + 360) % 360;
            const bit = r * 360 + c;
            const v = maskVals[Math.floor(bit / 6)];
            return v >= 0 && ((v >> (5 - bit % 6)) & 1) === 1;
        }

        // Every dot's position in the "user at the front, north up" frame never changes, nor does its
        // shade class, so both are worked out once. Screen S = Rx(a) * Ry(b) * V puts the front point V=(0,0,1)
        // under the marker, so V = Ry(b)^T * Rx(a)^T * S.
        function prepareDots() {
            const G = GLOBE;
            const sb = (G.px - G.cx) / G.r, cb = Math.sqrt(1 - sb * sb);
            const sa = -((G.cy - G.py) / G.r) / cb, ca = Math.sqrt(1 - sa * sa);
            const list = [];
            for (let j = G.row0; j <= G.row1; j++) {
                for (let i = 0; i < G.cols; i++) {
                    const x = i * G.cell + 3.5, y = j * G.cell + 3.5;
                    const X = (x - G.cx) / G.r, Y = (G.cy - y) / G.r;
                    const d2 = X * X + Y * Y;
                    if (d2 > 1) continue;
                    const Z = Math.sqrt(1 - d2);
                    const y1 = Y * ca + Z * sa, z1 = -Y * sa + Z * ca;
                    const vx = X * cb - z1 * sb, vz = X * sb + z1 * cb;
                    const shade = Z > 0.67 ? 0 : (Z > 0.33 ? 1 : 2);
                    const near = Math.sqrt((x - G.px) * (x - G.px) + (y - G.py) * (y - G.py)) <= G.near;
                    list.push({ i: i, j: j, vx: vx, vy: y1, vz: vz, cls: (near ? 0 : 3) + shade });
                }
            }
            dots = list;
        }

        function stripSrc(cls) {
            return cls < 3 ? 'gl_a' + colorIndex + '_' + cls + '.png' : 'gl_g' + (cls - 3) + '.png';
        }

        // runs of neighbouring land dots with the same shade, for a location in tenths of a degree
        function globeRuns(lat10, lon10) {
            if (!dots) prepareDots();
            const f = lat10 / 10 * Math.PI / 180, l = lon10 / 10 * Math.PI / 180;
            const sf = Math.sin(f), cf = Math.cos(f), sl = Math.sin(l), cl = Math.cos(l);
            const ex = -sl, ey = cl;                                 // east
            const nx = -sf * cl, ny = -sf * sl, nz = cf;             // north
            const ux = cf * cl, uy = cf * sl, uz = sf;               // the location itself
            const runs = [];
            let cur = null;
            for (let k = 0; k < dots.length; k++) {
                const d = dots[k];
                const wx = d.vx * ex + d.vy * nx + d.vz * ux;
                const wy = d.vx * ey + d.vy * ny + d.vz * uy;
                const wz = d.vy * nz + d.vz * uz;
                const lat = Math.asin(Math.max(-1, Math.min(1, wz))) * 180 / Math.PI;
                const lon = Math.atan2(wy, wx) * 180 / Math.PI;
                if (!isLand(lat, lon)) { cur = null; continue; }
                if (cur && cur.j === d.j && cur.i + cur.n === d.i && cur.cls === d.cls) cur.n++;
                else { cur = { i: d.i, j: d.j, n: 1, cls: d.cls }; runs.push(cur); }
            }
            return runs;
        }

        function drawGlobe() {
            if (!globeSea) return;
            if (!geo.ok) {
                globeSea.setProperty(hmUI.prop.VISIBLE, false);
                globePin.setProperty(hmUI.prop.VISIBLE, false);
                for (let k = 0; k < globeShown; k++) globeImgs[k].setProperty(hmUI.prop.VISIBLE, false);
                globeShown = 0;
                globeAt = null;
                return;
            }
            if (globeAt && globeAt[0] === geo.lat && globeAt[1] === geo.lon) { recolorGlobe(); return; }
            const runs = globeRuns(geo.lat, geo.lon);
            const n = Math.min(runs.length, GLOBE.pool);
            if (runs.length > GLOBE.pool) console.log('globe: ' + runs.length + ' runs, pool ' + GLOBE.pool);
            const c = GLOBE.cell;
            for (let k = 0; k < n; k++) {
                const run = runs[k], im = globeImgs[k];
                im.setProperty(hmUI.prop.MORE, { x: run.i * c, y: run.j * c, w: run.n * c, h: c });
                im.setProperty(hmUI.prop.SRC, stripSrc(run.cls));
                globeCls[k] = run.cls;
                if (k >= globeShown) im.setProperty(hmUI.prop.VISIBLE, true);
            }
            for (let k = n; k < globeShown; k++) globeImgs[k].setProperty(hmUI.prop.VISIBLE, false);
            globeShown = n;
            globeAt = [geo.lat, geo.lon];
            globeColor = colorIndex;
            globePin.setProperty(hmUI.prop.SRC, 'gl_pin' + colorIndex + '.png');
            globeSea.setProperty(hmUI.prop.VISIBLE, true);
            globePin.setProperty(hmUI.prop.VISIBLE, true);
        }

        function recolorGlobe() {
            if (!globeSea || globeColor === colorIndex) return;
            for (let k = 0; k < globeShown; k++) {
                if (globeCls[k] < 3) globeImgs[k].setProperty(hmUI.prop.SRC, stripSrc(globeCls[k]));
            }
            globePin.setProperty(hmUI.prop.SRC, 'gl_pin' + colorIndex + '.png');
            globeColor = colorIndex;
        }

        // ---------- location from the weather city ----------
        function cityKey(s) {
            return String(s).replace(/\s+/g, ' ').trim().toLowerCase();
        }
        function utf8(s) {
            const out = [];
            for (let k = 0; k < s.length; k++) {
                let c = s.charCodeAt(k);
                if (c >= 0xd800 && c < 0xdc00 && k + 1 < s.length) {
                    const d = s.charCodeAt(k + 1);
                    if (d >= 0xdc00 && d < 0xe000) { c = 0x10000 + ((c - 0xd800) << 10) + (d - 0xdc00); k++; }
                }
                if (c < 0x80) out.push(c);
                else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
                else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
                else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
            }
            return out;
        }
        function fnv1a(bytes) {
            let h = 0x811c9dc5;
            for (let k = 0; k < bytes.length; k++) h = Math.imul((h ^ bytes[k]) >>> 0, 0x01000193) >>> 0;
            return h;
        }
        function readAsset(name) {
            try {
                const [st, err] = hmFS.stat_asset(name);
                if (err !== 0 || !st || !(st.size > 0)) return null;
                const buf = new Uint8Array(st.size);
                const fd = hmFS.open_asset(name, hmFS.O_RDONLY);
                hmFS.read(fd, buf.buffer, 0, st.size);
                hmFS.close(fd);
                return buf;
            } catch (e) { return null; }
        }
        function parseInt10(buf, k, end) {
            let neg = false, v = 0, any = false;
            if (buf[k] === 45) { neg = true; k++; }
            for (; k < end; k++) {
                const ch = buf[k];
                if (ch < 48 || ch > 57) break;
                v = v * 10 + (ch - 48); any = true;
            }
            return any ? (neg ? -v : v) : NaN;
        }
        // the watch's UTC offset in quarter hours, from its local time and UTC (null if unknown)
        function watchTzQ() {
            try {
                const t = timeSensor;
                const local = Date.UTC(t.year, t.month - 1, t.day, t.hour, t.minute);
                const q = Math.round((local / 60000 - Math.floor(t.utc / 60000)) / 15);
                if (isFinite(q) && q >= -56 && q <= 56) return q;
            } catch (e) {}
            try {
                const q = Math.round(-new Date().getTimezoneOffset() / 15);
                if (isFinite(q) && q >= -56 && q <= 56) return q;
            } catch (e) {}
            return null;
        }
        // line format: name<TAB>lat*10<TAB>lon*10[<TAB>Jan offset<TAB>Jul offset] (offsets in quarter hours).
        // A name shared by places in different time zones has one line per zone, most populous first:
        // take the first in the watch's time zone, else the first.
        function lookupName(key, tzq) {
            const b = utf8(key);
            if (!b.length) return null;
            const num = fnv1a(b) % GEO_BUCKETS;
            const buf = readAsset('geo_' + (num < 10 ? '00' : (num < 100 ? '0' : '')) + num + '.txt');
            if (!buf) return null;
            let s = 0, first = null;
            while (s < buf.length) {
                let e = s;
                while (e < buf.length && buf[e] !== 10) e++;
                let same = e - s > b.length && buf[s + b.length] === 9;
                for (let k = 0; same && k < b.length; k++) if (buf[s + k] !== b[k]) same = false;
                if (same) {
                    const f = [];
                    let p = s + b.length + 1;
                    while (p < e && f.length < 4) {
                        f.push(parseInt10(buf, p, e));
                        while (p < e && buf[p] !== 9) p++;
                        p++;
                    }
                    if (f[0] >= -900 && f[0] <= 900 && f[1] >= -1800 && f[1] <= 1800) {
                        const r = [f[0], f[1]];
                        if (f.length < 4 || tzq === null) return first || r;
                        if (f[2] === tzq || f[3] === tzq) return r;
                        if (!first) first = r;
                    }
                } else if (first) break;          // lines of one name are next to each other
                s = e + 1;
            }
            return first;
        }
        // "Toronto", "Toronto, ON", "Toronto - Downtown", "Toronto (CA)" all find Toronto
        function lookupCity(key, tzq) {
            const tries = [key];
            const add = function (t) { t = t.trim(); if (t && tries.indexOf(t) < 0) tries.push(t); };
            add(key.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' '));
            add(key.split(',')[0]);
            add(key.split(' - ')[0]);
            const n = tries.length;
            for (let k = 0; k < n; k++) add(greekPlain(tries[k]));      // Greek without accents
            for (let k = 0; k < tries.length; k++) {
                const r = lookupName(tries[k], tzq);
                if (r) return r;
            }
            return null;
        }

        function saveGeo() {
            const vals = [1, geo.h, geo.lat, geo.lon];
            try { for (let i = 0; i < vals.length; i++) hmFS.SysProSetInt(GEO_KEYS[i], vals[i]); } catch (e) {}
            try {
                const buf = new Int32Array(vals);
                const fd = hmFS.open(GEO_FILE, hmFS.O_WRONLY | hmFS.O_CREAT | hmFS.O_TRUNC);
                hmFS.write(fd, buf.buffer, 0, buf.length * 4);
                hmFS.close(fd);
            } catch (e) {}
        }
        function setGeo(v) {
            if (v[0] === 1 && v[2] >= -900 && v[2] <= 900 && v[3] >= -1800 && v[3] <= 1800) {
                geo = { ok: true, h: v[1], lat: v[2], lon: v[3] };
                return true;
            }
            return false;
        }
        function loadGeo() {
            try {
                if (setGeo(GEO_KEYS.map(k => hmFS.SysProGetInt(k)))) return;
            } catch (e) {}
            try {
                const [st, err] = hmFS.stat(GEO_FILE);
                if (err === 0 && st && st.size >= 16) {
                    const buf = new Int32Array(4);
                    const fd = hmFS.open(GEO_FILE, hmFS.O_RDONLY);
                    hmFS.read(fd, buf.buffer, 0, 16);
                    hmFS.close(fd);
                    if (setGeo(Array.from(buf))) {
                        try { for (let i = 0; i < 4; i++) hmFS.SysProSetInt(GEO_KEYS[i], buf[i]); } catch (e) {}
                    }
                }
            } catch (e) {}
        }

        function weatherCity() {
            try {
                const fw = weatherSensor.getForecastWeather();
                const name = fw && fw.cityName;
                return (typeof name === 'string' && name.trim()) ? name : null;
            } catch (e) { return null; }
        }
        // Called at start, on every wake and whenever the weather data changes.
        // Only a new city name (or time zone) costs a file read; an unknown name keeps the last place found.
        function updateLocation() {
            const name = weatherCity();
            const tzq = watchTzQ();
            const seen = name === null ? null : name + '|' + tzq;
            if (name !== null && seen !== lastCity) {
                lastCity = seen;
                const key = cityKey(name);
                const h = fnv1a(utf8(key + '|' + tzq)) & 0x7fffffff;
                if (!(geo.ok && geo.h === h)) {
                    const r = lookupCity(key, tzq);
                    if (r) {
                        geo = { ok: true, h: h, lat: r[0], lon: r[1] };
                        saveGeo();
                    }
                }
            }
            drawGlobe();
        }

        // ---------- weather line: city name, temperature in °c or °f (tap to switch), icon ----------
        // weatherSensor.current is the current temperature in the unit set on the watch
        // (hmSetting.getTemperatureUnit(): 1 = Fahrenheit). If it isn't available, the system
        // temperature widget stays in charge and the unit can't be switched.
        const WL = { right: 368, y: 342, word_dy: 4, gap: 14, left: 16, cell: 25, letters: 12, dig_w: 29, sign_w: 33, unit_w: 33 };
        const UNIT_KEY = 'simple_dot_temp_unit';      // 1 = °c, 2 = °f; unset = as on the watch
        const UNIT_FILE = 'simple_dot_temp.dat';
        const TEMP_D = ["76.png","77.png","78.png","79.png","80.png","81.png","82.png","83.png","84.png","85.png"];
        const FOLD = {"à":"a","á":"a","â":"a","ã":"a","ä":"a","å":"a","ā":"a","ă":"a","ą":"a","æ":"ae","ç":"c","ć":"c","č":"c",
            "ď":"d","đ":"d","ð":"d","è":"e","é":"e","ê":"e","ë":"e","ē":"e","ė":"e","ę":"e","ě":"e","ğ":"g","ģ":"g","ì":"i","í":"i",
            "î":"i","ï":"i","ī":"i","į":"i","ı":"i","ķ":"k","ł":"l","ľ":"l","ĺ":"l","ļ":"l","ñ":"n","ń":"n","ň":"n","ņ":"n",
            "ò":"o","ó":"o","ô":"o","õ":"o","ö":"o","ø":"o","ō":"o","ő":"o","œ":"oe","ŕ":"r","ř":"r","ś":"s","š":"s","ş":"s",
            "ș":"s","ß":"ss","ť":"t","ţ":"t","ț":"t","þ":"th","ù":"u","ú":"u","û":"u","ü":"u","ū":"u","ů":"u","ű":"u","ų":"u",
            "ý":"y","ÿ":"y","ź":"z","ż":"z","ž":"z","’":"'","‘":"'",".":""};
        let tempSys = null;              // system WEATHER_CURRENT widget (fallback)
        let tempImgs = [], cityImgs = [];
        let unitPref = 0;

        function loadUnit() {
            let v;
            try { v = hmFS.SysProGetInt(UNIT_KEY); } catch (e) { v = undefined; }
            if (v === 1 || v === 2) return v;
            try {
                const [st, err] = hmFS.stat(UNIT_FILE);
                if (err === 0 && st && st.size >= 4) {
                    const buf = new Int32Array(1);
                    const fd = hmFS.open(UNIT_FILE, hmFS.O_RDONLY);
                    hmFS.read(fd, buf.buffer, 0, 4);
                    hmFS.close(fd);
                    if (buf[0] === 1 || buf[0] === 2) {
                        try { hmFS.SysProSetInt(UNIT_KEY, buf[0]); } catch (e) {}
                        return buf[0];
                    }
                }
            } catch (e) {}
            return 0;
        }
        function saveUnit(v) {
            try { hmFS.SysProSetInt(UNIT_KEY, v); } catch (e) {}
            try {
                const buf = new Int32Array([v]);
                const fd = hmFS.open(UNIT_FILE, hmFS.O_WRONLY | hmFS.O_CREAT | hmFS.O_TRUNC);
                hmFS.write(fd, buf.buffer, 0, 4);
                hmFS.close(fd);
            } catch (e) {}
        }
        function watchUnit() {
            try { return hmSetting.getTemperatureUnit() === 1 ? 2 : 1; } catch (e) { return 1; }
        }
        // current temperature as { t, unit } in the unit to show, or null if the sensor has none
        function currentTemp() {
            let v;
            try { v = weatherSensor.current; } catch (e) { v = undefined; }
            if (typeof v === 'string' && v.trim() !== '') v = Number(v);
            if (typeof v !== 'number' || !isFinite(v) || v < -150 || v > 200) return null;
            const from = watchUnit();
            const to = unitPref || from;
            let t = v;
            if (from === 1 && to === 2) t = v * 9 / 5 + 32;
            else if (from === 2 && to === 1) t = (v - 32) * 5 / 9;
            return { t: Math.round(t), unit: to };
        }
        // Greek names (Greek towns are looked up by their Greek names too): strip accents for the lookup,
        // and spell them in Latin letters for the dot font, e.g. "Θεσσαλονίκη" -> "thessaloniki"
        const GREEK_PLAIN = {"ά":"α","έ":"ε","ή":"η","ί":"ι","ό":"ο","ύ":"υ","ώ":"ω","ϊ":"ι","ΐ":"ι","ϋ":"υ","ΰ":"υ"};
        const GREEK_LATIN = {"α":"a","β":"v","γ":"g","δ":"d","ε":"e","ζ":"z","η":"i","θ":"th","ι":"i","κ":"k","λ":"l",
            "μ":"m","ν":"n","ξ":"x","ο":"o","π":"p","ρ":"r","σ":"s","ς":"s","τ":"t","υ":"y","φ":"f","χ":"ch","ψ":"ps","ω":"o"};
        function greekPlain(s) {
            let out = '';
            for (let k = 0; k < s.length; k++) out += GREEK_PLAIN[s[k]] || s[k];
            return out;
        }
        function greekLatin(s) {
            s = greekPlain(s).replace(/ου/g, 'ou').replace(/αυ/g, 'av').replace(/ευ/g, 'ev').replace(/γγ/g, 'ng');
            let out = '';
            for (let k = 0; k < s.length; k++) out += GREEK_LATIN[s[k]] || s[k];
            return out;
        }
        // "Toronto, ON" -> "toronto"; accents folded; Greek spelled in Latin letters; null if a letter can't be drawn
        function cityLabel(name) {
            let s = greekLatin(String(name).split(',')[0].replace(/\s*\(.*$/, '').toLowerCase());
            let out = '';
            for (let k = 0; k < s.length; k++) {
                const ch = s[k];
                if ((ch >= 'a' && ch <= 'z') || (ch >= '0' && ch <= '9') || ch === '-' || ch === "'") out += ch;
                else if (ch === ' ' || ch === '\t') out += ' ';
                else if (FOLD[ch] !== undefined) out += FOLD[ch];
                else return null;
            }
            out = out.replace(/\s+/g, ' ').trim();
            return out || null;
        }
        // longest start of the label that fits in n cells, preferring whole words
        function fitLabel(s, n) {
            if (s.length <= n) return s;
            const words = s.split(' ');
            let t = '';
            for (let k = 0; k < words.length; k++) {
                const next = t ? t + ' ' + words[k] : words[k];
                if (next.length > n) break;
                t = next;
            }
            return t || s.slice(0, n);
        }
        function letterSrc(ch) {
            if (ch === '-') return 'tx_dash.png';
            if (ch === "'") return 'tx_apos.png';
            return 'tx_' + ch + '.png';
        }
        function updateWeatherLine() {
            if (!tempSys) return;
            const cur = currentTemp();
            let left;
            if (cur) {
                const s = String(Math.abs(cur.t));
                const parts = [];
                if (cur.t < 0) parts.push(['tx_minus.png', WL.sign_w]);
                for (let k = 0; k < s.length; k++) parts.push([TEMP_D[Number(s[k])], WL.dig_w]);
                parts.push([cur.unit === 2 ? 'tx_degf.png' : '89.png', WL.unit_w]);
                let x = WL.right;
                for (let k = parts.length - 1; k >= 0; k--) x -= parts[k][1];
                left = x;
                for (let k = 0; k < tempImgs.length; k++) {
                    const im = tempImgs[k];
                    if (k < parts.length) {
                        im.setProperty(hmUI.prop.MORE, { x: x, y: WL.y, w: parts[k][1], h: 42 });
                        im.setProperty(hmUI.prop.SRC, parts[k][0]);
                        im.setProperty(hmUI.prop.VISIBLE, true);
                        x += parts[k][1];
                    } else im.setProperty(hmUI.prop.VISIBLE, false);
                }
                tempSys.setProperty(hmUI.prop.VISIBLE, false);
            } else {
                for (let k = 0; k < tempImgs.length; k++) tempImgs[k].setProperty(hmUI.prop.VISIBLE, false);
                tempSys.setProperty(hmUI.prop.VISIBLE, true);
                left = WL.right - 3 * WL.dig_w - WL.unit_w;      // room for the widest usual reading
            }
            const name = weatherCity();
            const label = name === null ? null : cityLabel(name);
            const room = Math.floor((left - WL.gap - WL.left) / WL.cell);
            const text = label ? fitLabel(label, Math.min(room, WL.letters)) : '';
            let x = left - WL.gap - text.length * WL.cell;
            for (let k = 0; k < cityImgs.length; k++) {
                const im = cityImgs[k];
                const ch = k < text.length ? text[k] : ' ';
                if (ch !== ' ') {
                    im.setProperty(hmUI.prop.MORE, { x: x + k * WL.cell, y: WL.y + WL.word_dy, w: WL.cell, h: 38 });
                    im.setProperty(hmUI.prop.SRC, letterSrc(ch));
                    im.setProperty(hmUI.prop.VISIBLE, true);
                } else im.setProperty(hmUI.prop.VISIBLE, false);
            }
        }
        function toggleUnit() {
            if (!currentTemp()) return;
            const shown = unitPref || watchUnit();
            unitPref = shown === 2 ? 1 : 2;
            saveUnit(unitPref);
            updateWeatherLine();
        }
        function refreshWeather() {
            updateLocation();
            updateWeatherLine();
        }

        __$$module$$__.module = DeviceRuntimeCore.WatchFace({
            init_view() {
            timeSensor = hmSensor.createSensor(hmSensor.id.TIME);
            batSensor = hmSensor.createSensor(hmSensor.id.BATTERY);
            colorIndex = loadColor();
            unitPref = loadUnit();
            loadBat();
            sampleBattery();
            try { batSensor.addEventListener(hmSensor.event.CHANGE, function () { onBattery(); }); } catch (e) {}

            console.log('Watch_Face.ScreenNormal');
            hmUI.createWidget(hmUI.widget.IMG, {
              x: 0, y: 0, w: L.bg[2], h: L.bg[3],
              src: '2.png',
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            // dotted globe, under everything else; hidden until a location is known
            globeSea = hmUI.createWidget(hmUI.widget.IMG, {
              x: 0, y: GLOBE.row0 * GLOBE.cell, src: 'gl_sea.png',
              show_level: hmUI.show_level.ONLY_NORMAL,
            });
            globeSea.setProperty(hmUI.prop.VISIBLE, false);
            for (let k = 0; k < GLOBE.pool; k++) {
              const im = hmUI.createWidget(hmUI.widget.IMG, {
                x: 0, y: GLOBE.row0 * GLOBE.cell, w: GLOBE.cell, h: GLOBE.cell, src: 'gl_g0.png',
                show_level: hmUI.show_level.ONLY_NORMAL,
              });
              im.setProperty(hmUI.prop.VISIBLE, false);
              globeImgs.push(im);
              globeCls.push(3);
            }
            globePin = hmUI.createWidget(hmUI.widget.IMG, {
              x: GLOBE.px - 9, y: GLOBE.py - 9, src: 'gl_pin' + colorIndex + '.png',
              show_level: hmUI.show_level.ONLY_NORMAL,
            });
            globePin.setProperty(hmUI.prop.VISIBLE, false);
            loadGeo();
            try { weatherSensor = hmSensor.createSensor(hmSensor.id.WEATHER); } catch (e) { weatherSensor = null; }
            try { weatherSensor.addEventListener(hmSensor.event.CHANGE, function () { refreshWeather(); }); } catch (e) {}
            updateLocation();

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

            for (let i = 0; i < 2; i++) {       // 0: usual place, 1: moved left for the bluetooth icon
              batteryText.push(hmUI.createWidget(hmUI.widget.TEXT_IMG, {
                x: L.batt[0] - i * BT_SHIFT, y: L.batt[2], w: L.batt[1], h: L.bat_h,
                font_array: ["76.png","77.png","78.png","79.png","80.png","81.png","82.png","83.png","84.png","85.png"],
                padding: false, h_space: 0,
                unit_sc: 'bat_gap.png', unit_tc: 'bat_gap.png', unit_en: 'bat_gap.png',   // blank: room for the icon
                align_h: hmUI.align.RIGHT,
                type: hmUI.data_type.BATTERY,
                show_level: hmUI.show_level.ONLY_NORMAL,
              }));
              batteryIcon.push(hmUI.createWidget(hmUI.widget.IMG, {
                x: BAT_ICON_X - i * BT_SHIFT, y: L.batt[2], w: ICONS.bolt[1], h: L.bat_h,
                src: BAT_ICON[batIconIndex(Math.max(0, batLevel()))],
                show_level: hmUI.show_level.ONLY_NORMAL,
              }));
            }
            btOff = readConnection();
            btIcon = hmUI.createWidget(hmUI.widget.IMG, {
              x: L.batt[0] + L.batt[1] - BT_OFF.w, y: L.batt[2], w: BT_OFF.w, h: L.bat_h,
              src: BT_OFF.src,
              show_level: hmUI.show_level.ONLY_NORMAL,
            });
            btIcon.setProperty(hmUI.prop.VISIBLE, btOff);
            try { hmBle.addListener(function (status) { onConnection(isBtOff(status)); }); } catch (e) {}

            tempSys = hmUI.createWidget(hmUI.widget.TEXT_IMG, {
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

            // our own temperature (sign, up to 3 digits, unit) and the city name, placed by updateWeatherLine
            for (let k = 0; k < 5; k++) {
              const im = hmUI.createWidget(hmUI.widget.IMG, {
                x: WL.right, y: WL.y, w: WL.dig_w, h: 42, src: TEMP_D[0],
                show_level: hmUI.show_level.ONLY_NORMAL,
              });
              im.setProperty(hmUI.prop.VISIBLE, false);
              tempImgs.push(im);
            }
            for (let k = 0; k < WL.letters; k++) {
              const im = hmUI.createWidget(hmUI.widget.IMG, {
                x: WL.left, y: WL.y + WL.word_dy, w: WL.cell, h: 38, src: 'tx_a.png',
                show_level: hmUI.show_level.ONLY_NORMAL,
              });
              im.setProperty(hmUI.prop.VISIBLE, false);
              cityImgs.push(im);
            }
            updateWeatherLine();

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

            // "charging 76 (bolt)": the word, up to three digits and the bolt; hidden unless charging
            for (let i = 0; i < 5; i++) {
              const im = hmUI.createWidget(hmUI.widget.IMG, {
                x: 0, y: L.popup.dig_y, src: BAT_D[0],
                show_level: hmUI.show_level.ONLY_NORMAL,
              });
              im.setProperty(hmUI.prop.VISIBLE, false);
              chargeImgs.push(im);
            }
            updateBatteryLine();

            // tap the battery line to show the estimated time left, then the total, 5 seconds each
            hmUI.createWidget(hmUI.widget.BUTTON, {
              x: L.bat_tap[0], y: L.bat_tap[1], w: L.bat_tap[2], h: L.bat_tap[3],
              text: '',
              normal_src: '0_Empty.png',
              press_src: '0_Empty.png',
              click_func: () => { toggleBatteryPopup(); },
              show_level: hmUI.show_level.ONLY_NORMAL,
            });

            // tap the weather line to switch between °c and °f
            hmUI.createWidget(hmUI.widget.BUTTON, {
              x: L.weather_tap[0], y: L.weather_tap[1], w: L.weather_tap[2], h: L.weather_tap[3],
              text: '',
              normal_src: '0_Empty.png',
              press_src: '0_Empty.png',
              click_func: () => { toggleUnit(); },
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
                sampleBattery();
                onConnection(readConnection());
                hidePopup();                // also redraws the battery line
                refreshWeather();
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
                try { hmBle.removeListener(); } catch (e) {}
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
