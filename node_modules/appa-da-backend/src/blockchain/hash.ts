import { createHash } from 'node:crypto';

/**
 * SHA-256 해시 함수 (Node.js `crypto` 모듈 사용).
 * 프론트엔드의 Web Crypto 구현과 동일한 직렬화 규칙을 공유해야
 * 두 환경에서 계산한 해시가 서로 일치한다.
 */
export function sha256(input: string): string {
  return createHash('sha256').update(input).digest('hex');
}

export function serializeForHash(payload: Record<string, unknown>): string {
  return JSON.stringify(payload, Object.keys(payload).sort());
}
