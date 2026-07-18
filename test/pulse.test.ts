import { describe, expect, it } from 'vitest';
import { pulse } from '../src/pulse.js';

describe('pulse', () => {
  it('returns the stable service status', () => {
    expect(pulse()).toEqual({ status: 'ok', service: 'codex-pulse' });
  });
});
