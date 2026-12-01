import fs from 'node:fs';
import zlib from 'node:zlib';

function createPng(width, height, r, g, b) {
  // Simple PNG generator with colored background and centered brand circle
  const buffer = Buffer.alloc(height * (width * 4 + 1));
  let offset = 0;
  const cx = width / 2;
  const cy = height / 2;
  const radius = width * 0.42;

  for (let y = 0; y < height; y++) {
    buffer[offset++] = 0; // Filter byte: None
    for (let x = 0; x < width; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist <= radius) {
        // Violet gradient
        const t = (x + y) / (width + height);
        const curR = Math.round(118 + t * 49);  // 118 (#76) to 167 (#A7)
        const curG = Math.round(85 + t * 54);   // 85 (#55) to 139 (#8B)
        const curB = Math.round(245 + t * 5);   // 245 (#F5) to 250 (#FA)
        buffer[offset++] = curR;
        buffer[offset++] = curG;
        buffer[offset++] = curB;
        buffer[offset++] = 255;
      } else {
        // Transparent or white corner
        buffer[offset++] = 255;
        buffer[offset++] = 255;
        buffer[offset++] = 255;
        buffer[offset++] = 255;
      }
    }
  }

  const compressed = zlib.deflateSync(buffer);

  // PNG Signature
  const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  // IHDR chunk
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8; // bit depth
  ihdrData[9] = 6; // color type: RGBA
  ihdrData[10] = 0; // compression
  ihdrData[11] = 0; // filter
  ihdrData[12] = 0; // interlace

  const ihdrChunk = createChunk('IHDR', ihdrData);
  const idatChunk = createChunk('IDAT', compressed);
  const iendChunk = createChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([pngSig, ihdrChunk, idatChunk, iendChunk]);
}

function createChunk(type, data) {
  const len = data.length;
  const chunk = Buffer.alloc(12 + len);
  chunk.writeUInt32BE(len, 0);
  chunk.write(type, 4, 4, 'ascii');
  data.copy(chunk, 8);
  const crc = crc32(chunk.subarray(4, 8 + len));
  chunk.writeInt32BE(crc, 8 + len);
  return chunk;
}

// CRC32 table
const crcTable = new Int32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    if (c & 1) c = 0xedb88320 ^ (c >>> 1);
    else c = c >>> 1;
  }
  crcTable[n] = c;
}

function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return c ^ -1;
}

// Generate icons
fs.mkdirSync('./public', { recursive: true });
fs.writeFileSync('./public/icon-192.png', createPng(192, 192, 118, 85, 245));
fs.writeFileSync('./public/icon-512.png', createPng(512, 512, 118, 85, 245));
fs.writeFileSync('./public/apple-touch-icon.png', createPng(180, 180, 118, 85, 245));
console.log('Successfully generated public/icon-192.png, public/icon-512.png, and public/apple-touch-icon.png');
