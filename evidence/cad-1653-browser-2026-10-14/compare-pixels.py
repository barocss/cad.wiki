import hashlib
import json
import struct
import zlib
from pathlib import Path

root = Path(__file__).parent / 'run'


def read_rgb(path):
    data = path.read_bytes()
    assert data[:8] == b'\x89PNG\r\n\x1a\n'
    offset = 8
    compressed = bytearray()
    while offset < len(data):
        length = struct.unpack_from('>I', data, offset)[0]
        kind = data[offset + 4:offset + 8]
        content = data[offset + 8:offset + 8 + length]
        offset += 12 + length
        if kind == b'IHDR':
            width, height, bits, color, compression, png_filter, interlace = struct.unpack('>IIBBBBB', content)
            assert (bits, color, compression, png_filter, interlace) == (8, 2, 0, 0, 0)
        elif kind == b'IDAT':
            compressed.extend(content)
        elif kind == b'IEND':
            break
    raw = zlib.decompress(compressed)
    stride = width * 3
    rows = []
    prior = bytearray(stride)
    pos = 0
    for _ in range(height):
        mode = raw[pos]
        pos += 1
        row = bytearray(raw[pos:pos + stride])
        pos += stride
        for i in range(stride):
            left = row[i - 3] if i >= 3 else 0
            above = prior[i]
            upper_left = prior[i - 3] if i >= 3 else 0
            if mode == 1:
                predictor = left
            elif mode == 2:
                predictor = above
            elif mode == 3:
                predictor = (left + above) // 2
            elif mode == 4:
                p = left + above - upper_left
                distances = (abs(p - left), abs(p - above), abs(p - upper_left))
                predictor = (left, above, upper_left)[distances.index(min(distances))]
            else:
                assert mode == 0
                predictor = 0
            row[i] = (row[i] + predictor) & 255
        rows.append(bytes(row))
        prior = row
    return data, width, height, rows


base_path = root / 'depth-4-top-canvas.png'
window_path = root / 'depth-8-window-canvas.png'
base_bytes, width, height, base = read_rgb(base_path)
window_bytes, w2, h2, window = read_rgb(window_path)
assert (width, height) == (w2, h2)


def rgb(rows, x, y):
    return list(rows[y][x * 3:x * 3 + 3])


points = [(605, 358), (400, 200), (440, 350), (810, 350), (605, 515), (370, 350)]
report = {
    'schema': 'cad-1653-actual-browser-png-rgb-comparison-v1',
    'source': 'headed Chrome 155 WebGL2 canvas screenshots recorded by driver.mjs',
    'dimensions': [width, height],
    'images': {
        'depth4': {'path': str(base_path), 'sha256': hashlib.sha256(base_bytes).hexdigest()},
        'depth8': {'path': str(window_path), 'sha256': hashlib.sha256(window_bytes).hexdigest()},
    },
    'samples': [{'xy': [x, y], 'depth4': rgb(base, x, y), 'depth8': rgb(window, x, y)} for x, y in points],
    'changedPixelCount': sum(base[y][x * 3:x * 3 + 3] != window[y][x * 3:x * 3 + 3]
                             for y in range(height) for x in range(width)),
}
(root / 'pixel-comparison.json').write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps(report))
