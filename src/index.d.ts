export interface Input {
  claimId: string;
  protocolDigest: string;
  criterionId: string;
  frozen: boolean;
  heldOut: boolean;
}
export type Preview = { ok: true; mode: 'preview'; result: Readonly<Record<string, unknown>> } | { ok: false; mode: 'preview'; reason: string };
export function preview(input: Input): Preview;
