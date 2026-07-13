const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API 요청 실패 (${res.status}): ${body}`);
  }
  return res.json() as Promise<T>;
}

/**
 * 백엔드가 실행 중일 때만 사용된다. 프론트엔드는 백엔드 없이도
 * 로컬 블록체인 엔진으로 완전히 동작하도록 설계되어 있으므로,
 * 이 클라이언트는 "공유 원장 동기화"가 필요할 때 선택적으로 호출한다.
 */
export const api = {
  getChain: () => request<unknown>('/blockchain/chain'),
  getChainStatus: () => request<{ length: number; difficulty: number }>('/blockchain/status'),
  validateChain: () => request<{ valid: boolean }>('/blockchain/validate', { method: 'POST' }),
  submitTransaction: (payload: unknown) =>
    request<unknown>('/transactions', { method: 'POST', body: JSON.stringify(payload) }),
};
