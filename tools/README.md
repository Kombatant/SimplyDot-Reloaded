# Tools

## build_globe.py

Rebuilds everything the dotted globe needs:

- `src/assets/gl_*.png`: the sea dots, the land-dot strips (grey, plus each minute colour in three shades) and the location marker, in Zepp's palette TGA format.
- `src/assets/geo_000.txt` … `geo_127.txt`: the city lookup. Each line is `name<TAB>lat×10<TAB>lon×10`, and a name's file is its FNV-1a hash (lower-cased UTF-8) modulo 128.
- The `GEO_MASK` line in `src/watchface/index.js`: a 1° land/sea bitmap (360 × 180 bits, base64).

It needs Python 3 with `numpy` and `Pillow`, plus two downloads:

```sh
curl -LO https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_land.geojson
curl -LO https://download.geonames.org/export/dump/cities5000.zip && unzip cities5000.zip
python3 tools/build_globe.py ne_50m_land.geojson cities5000.txt
```

The globe geometry (`CX`, `CY`, `R`, rows, columns) and the bucket count must match `GLOBE` and `GEO_BUCKETS` in `index.js`.

Data: land outlines from [Natural Earth](https://www.naturalearthdata.com/) (public domain); city names and coordinates from [GeoNames](https://www.geonames.org/) (CC BY 4.0).
