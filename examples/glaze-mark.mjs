import { createHash } from 'node:crypto';
import { Image } from '../lib/index.js';

const smallW = 8;
const smallH = 6;
const colorRows = [
  [1, 1, 1, 0, 2, 2, 2, 0],
  [1, 0, 1, 0, 2, 0, 2, 0],
  [1, 1, 1, 0, 2, 2, 2, 0],
  [0, 3, 0, 3, 3, 0, 4, 4],
  [3, 3, 3, 0, 0, 4, 4, 4],
  [5, 0, 5, 5, 0, 5, 0, 5],
];
const smallData = new Uint8Array(smallW * smallH);
colorRows.forEach((row, y) => {
  row.forEach((value, x) => {
    smallData[y * smallW + x] = value;
  });
});
const chip = new Image(smallW, smallH, { colorModel: 'GREY', data: smallData });
const chipMarks = chip.glazeMarks();
for (let row = 0; row < smallH; row++) {
  const cells = [];
  for (let column = 0; column < smallW; column++) {
    cells.push(String(chipMarks.getValue(column, row, 0)));
  }
  console.log(cells.join(' '));
}

const bigW = 32;
const bigH = 21;
const bigData = new Uint8Array(bigW * bigH);
for (let row = 0; row < bigH; row++) {
  for (let column = 0; column < bigW; column++) {
    const localRow = row % 7;
    const localColumn = column % 8;
    const color = 1 + ((Math.floor(column / 8) + Math.floor(row / 7)) % 4);
    const painted =
      (localRow === 0 && localColumn >= 1 && localColumn <= 5) ||
      (localRow === 1 && (localColumn === 1 || localColumn === 5)) ||
      (localRow === 2 && localColumn >= 1 && localColumn <= 5);
    if (painted) bigData[row * bigW + column] = color;
  }
}
const slab = new Image(bigW, bigH, { colorModel: 'GREY', data: bigData });
const slabMarks = slab.glazeMarks();
const bytes = Buffer.alloc(bigW * bigH);
for (let row = 0; row < bigH; row++) {
  for (let column = 0; column < bigW; column++) {
    bytes[row * bigW + column] = slabMarks.getValue(column, row, 0);
  }
}
console.log('kiln', createHash('sha256').update(bytes).digest('hex'));
