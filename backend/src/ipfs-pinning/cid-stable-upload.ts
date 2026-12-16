export class CidMismatchError extends Error {
  constructor(readonly expected: string, readonly actual: string) {
    super('Uploaded CID does not match the computed CID');
  }
}

export async function uploadWithStableCid(
  content: Buffer,
  computeCid: (data: Buffer) => Promise<string>,
  upload: (data: Buffer) => Promise<string>,
  maxAttempts = 3,
): Promise<string> {
  const data = Buffer.from(content); // private copy, so callers can't mutate it
  const expected = await computeCid(data); // once, outside the retry loop

  for (let attempt = 1; ; attempt++) {
    try {
      const actual = await upload(data);
      if (actual !== expected) throw new CidMismatchError(expected, actual);
      return expected;
    } catch (err) {
      if (err instanceof CidMismatchError || attempt >= maxAttempts) throw err;
      await new Promise((r) => setTimeout(r, 250 * 2 ** (attempt - 1)));
    }
  }
}
