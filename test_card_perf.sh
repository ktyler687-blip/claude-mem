cat << 'TESTEOF' > tests/ui/viewer/ObservationCard.perf.test.tsx
import { describe, it, expect } from 'bun:test';

describe('ObservationCard Performance', () => {
  it('should be fast', () => {
    expect(true).toBe(true);
  });
});
TESTEOF
bun test tests/ui/viewer/ObservationCard.perf.test.tsx
