export const WEIGHT_FORMATS = {
  FP32: { bits: 32, label: '32-bit float' },
  FP16: { bits: 16, label: '16-bit float' },
  BF16: { bits: 16, label: '16-bit brain float' },
  INT8: { bits: 8, label: '8-bit integer' },
  INT4: { bits: 4, label: '4-bit integer' },
} as const;

export type WeightFormat = keyof typeof WEIGHT_FORMATS;

export function calculateWeightMemoryBytes(parameters: number, format: WeightFormat) {
  return parameters * WEIGHT_FORMATS[format].bits / 8;
}

export function calculatePrefillDecode({
  parameters,
  promptTokens,
  outputTokens,
  batchSize,
  bytesPerParameter,
}: {
  parameters: number;
  promptTokens: number;
  outputTokens: number;
  batchSize: number;
  bytesPerParameter: number;
}) {
  const weightBytes = parameters * bytesPerParameter;
  const prefillFlops = 2 * parameters * promptTokens * batchSize;
  const decodeFlops = 2 * parameters * outputTokens * batchSize;
  const prefillWeightIntensity = prefillFlops / weightBytes;
  const decodeWeightIntensity = decodeFlops / (weightBytes * outputTokens);
  return { weightBytes, prefillFlops, decodeFlops, prefillWeightIntensity, decodeWeightIntensity };
}
