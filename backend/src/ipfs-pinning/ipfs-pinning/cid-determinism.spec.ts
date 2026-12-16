import { computeCid } from './compute-cid'; // point at your CID function

const KiB256 = 262144;
const sizes = [0, 1, KiB256 - 1, KiB256, KiB256 + 1, KiB256 * 174 + 1];

describe('CID determinism', () => {
  it.each(sizes)('is stable at %i bytes', async (size) => {
    const data = Buffer.alloc(size, 7);
    const first = await computeCid(data);
    expect(await computeCid(Buffer.from(data))).toBe(first);
    expect(first).toMatchSnapshot();
  });
});
