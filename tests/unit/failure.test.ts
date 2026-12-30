import { format } from 'node:util';
import { afterEach, expect, test, vi } from 'vitest';
import { failure } from '@/lib/failure';

afterEach(() => vi.restoreAllMocks());

test('logs the message as plain text, even when it looks like a log format', () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  failure(new Error('x'), 'Failed %s 100%');
  expect(format(...log.mock.calls[0])).toMatch(/^Failed %s 100%: \w+$/);
});
