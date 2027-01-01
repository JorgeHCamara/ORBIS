"""Execute python -B gerar.py com NumPy, Pillow e Shapely 2 no ambiente de produção.

A cena lê apenas base.js. Os vetores são derivados do Natural Earth 1:10 milhões
arquivado no projeto Amapá. O segmento do Araguari segue o curso histórico.
A faixa é uma máscara editorial. A ligação reta a oeste não é uma fronteira.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
BOUNDS = (-62, -5, -42, 10)  # oeste, sul, leste, norte


def vectors():
    from shapely import LineString, box, get_parts
    raw = json.loads((ROOT / "amapa/previa_v2/geo.json").read_text("utf-8"))
    reg = json.loads((ROOT / "amapa/full/regiao.json").read_text("utf-8"))
    selected = ("terra", "guiana", "faixa", "fronteira", "oiapoque", "araguari", "costa")
    d = {name: raw[name] for name in selected}
    # A rede da região já exclui o trecho histórico do Araguari e o Oiapoque.
    # O Amazonas, o Negro e o Branco estão em chaves próprias na base regional.
    clip = box(*BOUNDS)
    streams = []
    for coords in [reg["amazonas"], reg["negro"], reg["branco"], *reg["rios"]]:
        for segment in get_parts(LineString(coords).intersection(clip)):
            if segment.geom_type == "LineString" and segment.length > 0:
                points = [[round(x, 6), round(y, 6)] for x, y in segment.coords]
                if len(set(map(tuple, points))) > 1:
                    streams.append(points)
    d["rios"] = streams
    directed = {(tuple(a), tuple(b)) for key in ("oiapoque", "araguari")
                for a, b in zip(d[key], d[key][1:])}
    forbidden = directed | {(b, a) for a, b in directed}
    assert all((tuple(a), tuple(b)) not in forbidden for p in streams for a, b in zip(p, p[1:]))
    assert d["fronteira"][:len(d["oiapoque"])] == d["oiapoque"]
    assert d["costa"][0] == d["oiapoque"][0] and d["costa"][-1] == d["araguari"][0]
    return d


def write(d):
    js = "window.ORBIS_GEO=" + json.dumps(d, separators=(",", ":"), allow_nan=False) + ";\n"
    payload = js.encode("utf-8")
    assert len(payload) < 1_300_000, len(payload)
    (HERE / "base.js").write_bytes(payload)
    print("base.js", len(payload), "bytes,", len(d["rios"]), "rios, altMax", d["altMax"])


def terrain(geo):
    """Reprojeta centros dos pixels Terrarium e amostra a grade norte-sul.

    Terrain Tiles (Mapzen), acesso em 01/01/2027, https://registry.opendata.aws/terrain-tiles/
    Créditos globais: ETOPO1 — NOAA, GMTED2010 e SRTM — U.S. Geological Survey.
    https://github.com/tilezen/joerd/blob/master/docs/attribution.md
    https://github.com/tilezen/joerd/blob/master/docs/formats.md
    terrarium-z6.png é um recorte sem perdas do mosaico Web Mercator original.
    Para refazer o recorte, forneça os arquivos dados/z6-X-Y.png de
    https://s3.amazonaws.com/elevation-tiles-prod/terrarium/6/X/Y.png
    para X em 20..24 e Y em 30..32. O gerador não faz chamadas de rede.
    """
    import base64
    from io import BytesIO
    import numpy as np
    from PIL import Image
    from shapely import Polygon, contains_xy, prepare

    coords = [(x, y) for x in range(20, 25) for y in range(30, 33)]
    tiles = [HERE / f"z6-{x}-{y}.png" for x, y in coords]
    crop = HERE / "terrarium-z6.png"
    if not crop.exists() and not any(p.exists() for p in tiles):
        raise FileNotFoundError("Falta o recorte terrarium-z6.png ou o conjunto de 15 blocos.")

    # Os vértices extremos representam exatamente os limites geográficos.
    # u = (lon + 62)/20, v = (10 - lat)/15. Para ler via canvas,
    # amostrar o canal vermelho em (u*(width-1), v*(height-1)).
    width, height = 912, 684
    west, south, east, north = BOUNDS
    lon = np.linspace(west, east, width)[None, :]
    lat = np.linspace(north, south, height)[:, None]
    x = ((180 + lon) / 360 * 64 - 20)*256 - .5
    y = ((1 - np.arcsinh(np.tan(np.deg2rad(lat))) / np.pi)*32 - 30)*256 - .5
    left, top = int(np.floor(x.min())), int(np.floor(y.min()))
    right, bottom = int(np.floor(x.max()))+2, int(np.floor(y.max()))+2
    if all(p.exists() for p in tiles):
        grid = Image.new("RGB", (5*256, 3*256))
        for (tx, ty), source in zip(coords, tiles):
            with Image.open(source) as tile:
                assert tile.size == (256, 256) and tile.format == "PNG", source
                grid.paste(tile.convert("RGB"), ((tx - 20)*256, (ty - 30)*256))
        grid.crop((left, top, right, bottom)).save(crop, optimize=True)
    with Image.open(crop) as im:
        assert im.mode == "RGB" and im.size == (right-left, bottom-top)
        r, g, b = np.asarray(im, dtype="f").transpose(2, 0, 1)
        mosaic = r*256 + g + b/256 - 32768
    x, y = x-left, y-top
    i, j = np.floor(x).astype(int), np.floor(y).astype(int)
    assert i.min() >= 0 and j.min() >= 0
    assert i.max()+1 < mosaic.shape[1] and j.max()+1 < mosaic.shape[0]
    dx, dy = x-i, y-j
    high = mosaic[j, i]*(1-dx) + mosaic[j, i+1]*dx
    low = mosaic[j+1, i]*(1-dx) + mosaic[j+1, i+1]*dx
    meters = high*(1-dy) + low*dy

    # Máscara pelos anéis vetoriais da própria cena, respeitando ilhas e furos.
    land = np.zeros((height, width), dtype=bool)
    for ring in geo["terra"]:
        poly = Polygon(ring)
        x0, y0, x1, y1 = poly.bounds
        if x1 < west or x0 > east or y1 < south or y0 > north:
            continue
        prepare(poly)
        region = np.ix_(((lat >= y0) & (lat <= y1)).ravel(), ((lon >= x0) & (lon <= x1)).ravel())
        land[region] ^= contains_xy(poly, lon[:, region[1].ravel()], lat[region[0].ravel(), :])
    meters[~land | (meters < 0)] = 0
    top = round(float(meters.max()), 2)
    assert 1000 < top < 4000 and np.isfinite(meters).all()
    pixels = np.rint(meters * (255 / top)).astype(np.uint8)
    assert pixels.max() == 255 and pixels[~land].max() == 0
    data = BytesIO()
    Image.fromarray(pixels).save(data, format="PNG", optimize=True)
    png = data.getvalue()
    assert np.array_equal(np.asarray(Image.open(BytesIO(png))), pixels)
    row, col = np.unravel_index(np.argmax(meters), meters.shape)
    print("DEM", width, height, "pico amostrado", round(lon[0, col], 3), round(lat[row, 0], 3))
    return "data:image/png;base64," + base64.b64encode(png).decode("ascii"), top


if __name__ == "__main__":
    geo = vectors()
    geo["relevo"], geo["altMax"] = terrain(geo)
    write(geo)
