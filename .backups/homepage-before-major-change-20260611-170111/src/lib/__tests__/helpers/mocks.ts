import { vi } from 'vitest';
import { createFetchResponse } from './fixtures';

export function mockFetchSuccess(data: unknown) {
  return vi.spyOn(globalThis, 'fetch').mockResolvedValue(createFetchResponse(data, 200, true));
}

export function mockFetchError(status: number, statusText: string) {
  return vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    createFetchResponse(null, status, false)
  );
}

export function mockFetchNetworkError() {
  return vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
}

export function mockFetchDelayed(delayMs: number) {
  return vi.spyOn(globalThis, 'fetch').mockImplementation(
    () => new Promise((resolve) => setTimeout(resolve, delayMs)) as Promise<Response>
  );
}

export function mockFetchSequence(...responses: Response[]) {
  let callCount = 0;
  return vi.spyOn(globalThis, 'fetch').mockImplementation(() => {
    const resp = responses[callCount];
    callCount = Math.min(callCount + 1, responses.length - 1);
    return Promise.resolve(resp);
  });
}
