const cid = await uploadWithStableCid(
  content,
  (data) => this.computeCid(data),     // your current chunk-and-hash code
  (data) => this.uploadToProvider(data), // one attempt, returns the CID
);
