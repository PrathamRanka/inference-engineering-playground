export function calculateKvCacheBytes({
  layers,
  batchSize,
  sequenceLength,
  kvHeads,
  headDim,
  bytesPerElement,
}: {
  layers: number;
  batchSize: number;
  sequenceLength: number;
  kvHeads: number;
  headDim: number;
  bytesPerElement: number;
}) {
  return 2 * layers * batchSize * sequenceLength * kvHeads * headDim * bytesPerElement;
}
