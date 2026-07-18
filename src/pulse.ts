export type PulseStatus = Readonly<{
  status: 'ok';
  service: 'codex-pulse';
}>;

const PULSE_STATUS: PulseStatus = Object.freeze({
  status: 'ok',
  service: 'codex-pulse',
});

export function pulse(): PulseStatus {
  return PULSE_STATUS;
}
