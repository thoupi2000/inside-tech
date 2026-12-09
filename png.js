const pngSignature = Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10);
const crcTable = Uint32Array.from({ length: 256 }, (_, value) => {
  for (let bit = 0; bit < 8; bit++) {
    value = (value >>> 1) ^ ((value & 1) ? 0xedb88320 : 0);
  }
  return value;
});

function chunk(type, data) {
  const bytes = new Uint8Array(data.length + 12);
  const view = new DataView(bytes.buffer);
  view.setUint32(0, data.length);
  bytes.set(new TextEncoder().encode(type), 4);
  bytes.set(data, 8);
  let crc = 0xffffffff;
  for (let index = 4; index < bytes.length - 4; index++) {
    crc = (crc >>> 8) ^ crcTable[(crc ^ bytes[index]) & 255];
  }
  view.setUint32(bytes.length - 4, crc ^ 0xffffffff);
  return bytes;
}

export async function renderPng(width, height, draw) {
  const header = new Uint8Array(13);
  const view = new DataView(header.buffer);
  view.setUint32(0, width);
  view.setUint32(4, height);
  header[8] = 8;
  header[9] = 2;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  const stripHeight = 128;
  canvas.height = stripHeight;
  const context = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
  const rowLength = width * 3 + 1;
  let top = 0;
  const strips = new ReadableStream({
    pull(controller) {
      const rows = Math.min(stripHeight, height - top);
      context.setTransform(1, 0, 0, 1, 0, -top);
      context.imageSmoothingQuality = 'high';
      draw(context);
      const rgba = context.getImageData(0, 0, width, rows).data;
      const filtered = new Uint8Array(rows * rowLength);
      for (let y = 0; y < rows; y++) {
        const offset = y * rowLength;
        filtered[offset] = 1;
        let red = 0, green = 0, blue = 0;
        for (let x = 0; x < width; x++) {
          const pixel = (y * width + x) * 4;
          const output = offset + 1 + x * 3;
          filtered[output] = rgba[pixel] - red;
          filtered[output + 1] = rgba[pixel + 1] - green;
          filtered[output + 2] = rgba[pixel + 2] - blue;
          red = rgba[pixel];
          green = rgba[pixel + 1];
          blue = rgba[pixel + 2];
        }
      }
      controller.enqueue(filtered);
      top += rows;
      if (top === height) controller.close();
    }
  });

  const parts = [pngSignature, chunk('IHDR', header)];
  const reader = strips.pipeThrough(new CompressionStream('deflate')).getReader();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(chunk('IDAT', value));
    }
  } finally {
    canvas.width = 1;
    canvas.height = 1;
  }
  parts.push(chunk('IEND', new Uint8Array()));
  return new Blob(parts, { type: 'image/png' });
}
