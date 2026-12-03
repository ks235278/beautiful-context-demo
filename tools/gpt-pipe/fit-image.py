# 作品の絵を BC の形（縦 720×1080）に切り抜いて保存する。gpt-pipe が Wikimedia Commons から取った絵に使う。
#   py fit-image.py 元の絵 書き出し先.jpg
# 縦長の絵は上寄り（顔が上にあることが多い）、横長の絵は真ん中で切る。
import sys
from PIL import Image, ImageOps

src, dst = sys.argv[1], sys.argv[2]
W, H = 720, 1080
im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
scale = max(W / im.width, H / im.height)
w, h = round(im.width * scale), round(im.height * scale)
im = im.resize((w, h), Image.LANCZOS)
left = (w - W) // 2
top = int((h - H) * (0.2 if h > H else 0.5))
im = im.crop((left, top, left + W, top + H))
im.save(dst, 'JPEG', quality=84, optimize=True, progressive=True)
print(f'{dst} {W}x{H}')
