# SimplyDot Reloaded

> [!IMPORTANT]  
> Used various LLMs as a playground for code generation and assistance in forking/structuring/coding the project.

A minimal dot-matrix watch face for the **Amazfit Bip Max** (Zepp OS, 432 × 514).
Every line is right-aligned, the big clock dominates the middle, and the minutes come in a colour of your choice.

![SimplyDot Reloaded: normal screen, battery estimate and always-on screen](docs/screenshot.png)

*Left to right: the normal screen with the globe on Toronto, the same face in Tokyo with amber minutes while charging, the battery line when the phone is not connected, in Oakland after tapping the battery (time left) and the weather line (°f), the same 5 seconds later (the whole charge), and the always-on screen.*

## Install

<img src="docs/install-qr.png" alt="Install QR code" width="220" align="right">

1. Open this page on another screen (a computer, for example).
2. In the **Zepp** app on your phone, go to **Profile → your watch → Developer Mode → Scan**.
3. Scan the QR code. The watch face downloads from the [v1.4.9 release](../../releases/tag/v1.4.9) and installs on your watch.
4. To check which version you have, look at the face's name under **Developer Mode**: it includes the version, e.g. `SimplyDot Reloaded 1.4.9`.

If you don't see **Developer Mode**, go to **Profile → Settings → About** and tap the Zepp logo 7 times.
Your phone and watch must be signed in to the same Zepp account, and you need Zepp app 6.6.0 or newer.

The QR code contains:

```
zpkd1://github.com/Kombatant/SimplyDot-Reloaded/releases/download/v1.4.9/SimplyDot_Reloaded.zip
```

You can also download `SimplyDot_Reloaded.zip` from the [releases page](../../releases) and host it anywhere. Build your own QR code from its direct-download link with `https://` replaced by `zpkd1://`.

<br clear="right">

## Features

- **Big clock with coloured minutes.** Tap the clock to cycle the minute colour: white, red, blue, YInMn blue (default), amber, yellow and purple. The am/pm marker (12-hour mode) follows the same colour, and your choice is remembered.
- **One-line date:** `sat 03 jan 2026`, with the full four-digit year.
- **Battery line:** the level with a dotted battery icon that fills with the charge: one row lit below 38%, two from 38%, three from 63% and four from 88%. It never shows empty, so it can't be read as a `0`. While the watch charges it reads `charging 76` with a bolt instead; see [How the battery estimate works](#how-the-battery-estimate-works) for how the face notices.
- **Phone not connected:** when the watch loses its Bluetooth connection to the phone, a Bluetooth sign with a small red x appears at the right end of the battery line, and the rest of the line moves left to make room. It disappears when the phone is back.
- **Battery time left.** Tap the battery line to show an estimate, such as `13d 20h left`, for 5 seconds, then the whole charge's expected life, such as `total 17d 7h`, for another 5 seconds. Tap again to skip ahead: from the time left to the total, from the total back to the battery. See [How the battery estimate works](#how-the-battery-estimate-works).
- **Dotted globe that follows you.** A dot-matrix globe rises behind the bottom lines, turned so the place your weather comes from sits under a small marker. Land near you takes the minute colour and the rest stays grey. See [How the globe finds you](#how-the-globe-finds-you).
- **Weather line with your city:** `toronto 17°c` plus a weather icon. Tap the weather line to switch between °c and °f; your choice is remembered. Long city names are shortened to whole words where possible. Greek names are spelled in Latin letters; names in other scripts the dot font can't draw (for example Chinese) are left out.
- **Activity:** steps, BioCharge (%), and heart rate with a red heart.
- **Always-on display:** hours and the coloured minutes on black.
- **Layout:** all lines end on the same right edge, with equal spacing between them.

## How the globe finds you

Watch faces can't read GPS, so the globe (and the city on the weather line) uses the city name from the Zepp weather data:

- The name is looked up in a built-in list of about 100,000 place names (every town of 5,000 people or more, plus foreign-language names of cities over a million). Variants such as `Toronto, ON` or `Toronto (CA)` also match.
- Greek towns can also be found by their Greek names, with or without accents (`Αθήνα`, `ΑΘΗΝΑ`). The weather line spells them in Latin letters, e.g. `athina`, because the dot font has no Greek letters. Other non-Latin names (Russian, Japanese and so on) are only known for cities over a million and aren't shown on the weather line.
- It checks again whenever the weather data changes and each time the screen wakes. Only a new city name costs a lookup.
- If a name isn't in the list, the globe stays on the last place it found. The last place is stored in the watch's system settings with a backup file, so it survives restarts.
- Until a first place is found (for example, right after installing with no weather synced yet), the globe stays hidden.
- When several places share a name, it picks the one in your watch's time zone (summer or winter time), so `London` is London, Ontario on a watch set to Toronto time and London, England on one set to UK time. If several match, the most populous of them wins; if none do, the most populous overall. Zepp sends only the city name, with no country or coordinates.

## How the battery estimate works

Zepp OS gives watch faces the battery percentage but not the charging status, so the face learns from the percentage alone:

- It notes the level and time after each charge (a rise of 2% or more, or reaching 100%) and measures how fast the battery drops from there.
- It keeps a learned average drain rate from earlier charge cycles, so the estimate is sensible even right after charging. It switches to the current cycle's rate as data comes in.
- The total adds the time since the last charge (since it left 100%, if it sat on the charger) to the estimated time left. It is skipped while the face shows `still learning`.
- Right after installing, it shows `still learning` until it has seen at least a 3% drop over 3 hours.
- The battery line switches to `charging 76` with a bolt once the face sees the level rise by 2% or more within 10 minutes of last looking at it, so it appears a few minutes after you put the watch on the charger. It goes back to the battery icon 20 minutes after the last rise (so also after sitting at 100% for 20 minutes) or as soon as the level drops. A tap on the battery line does nothing while it shows `charging`.
- The data survives watch restarts. It is stored in the watch's system settings with a backup file.

## Repository layout

```
src/                  watch face package contents (what goes into device.zip)
  app.json            app manifest (appId, version, target device)
  app.js
  watchface/index.js  the watch face (Zepp OS API 1.0)
  assets/             images in Zepp's TGA format (named .png), including the globe (gl_*.png)
  assets/geo_*.txt    city name → latitude/longitude lookup for the globe
docs/                 screenshot and install QR code
tools/                rebuild the globe images, city lookup, land mask and dot lettering, and render the screenshot (see tools/README.md)
```

The images in `assets/` are not real PNG files. They are Zepp palette TGA images (RGBA palette, width padded to 16 px). Re-saving them as ordinary PNGs will break the face. The watch blends partly transparent colours as premultiplied alpha, so a palette colour must already be multiplied by its alpha (the tools do this); otherwise soft edges and faint dots show up as bright boxes.

### Building the package yourself

The installable package is a zip that contains one file, `device.zip`, which holds the contents of `src/`:

```sh
cd src && zip -r -D -X ../device.zip . -x '.*' && cd ..
zip SimplyDot_Reloaded.zip device.zip
```

When you publish a release, attach the zip as `SimplyDot_Reloaded.zip`. The install QR code points at one specific release (`releases/download/<tag>/SimplyDot_Reloaded.zip`), so regenerate `docs/install-qr.png` and update the link above for each new release. The Zepp app shows no version for watch faces, so the face's name carries it: update both `appName` fields in `src/app.json` along with `version`.

## Credits

- Based on nyliya's [**simple_dot**](https://amazfitwatchfaces.com/bip/view/45302) watch face for the Amazfit Bip 6, made with SashaCX75's Watch Face Editor.
- Land outlines from [Natural Earth](https://www.naturalearthdata.com/) (public domain). City names and coordinates from [GeoNames](https://www.geonames.org/) (CC BY 4.0).
- Dot lettering for the weekdays, months and battery messages uses the **Doto** font (SIL Open Font License 1.1).
- Ported to the Bip Max and extended with colour switching, the one-line date, the battery estimate, the location globe and the new layout.

## Notes

- Built for and tested on the Amazfit Bip Max. Other Zepp OS watches with a different screen size are not supported.
- Hosting your own build? Keep the same `appId` in `src/app.json` and raise `version.code`, so the new build replaces the old one on the watch.
