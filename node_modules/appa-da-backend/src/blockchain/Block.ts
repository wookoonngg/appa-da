import { sha256, serializeForHash } from './hash.js';
import type { Block, LedgerEntry } from './types.js';

/**
 * Proof-of-Work 채굴: nonce를 증가시키며 difficulty 개수만큼 0으로 시작하는
 * 해시를 찾을 때까지 반복한다. 서버 사이드에서는 동기적으로 계산해도
 * 무방하지만, 이벤트 루프 블로킹을 피하기 위해 일정 주기로 양보한다.
 */
export function mineBlock(
  index: number,
  entries: LedgerEntry[],
  previousHash: string,
  difficulty: number,
): Block {
  const timestamp = new Date().toISOString();
  const target = '0'.repeat(difficulty);
  let nonce = 0;
  let hash = '';

  for (;;) {
    const payload = serializeForHash({ index, timestamp, entries, previousHash, nonce });
    hash = sha256(payload);
    if (hash.startsWith(target)) break;
    nonce += 1;
  }

  return { index, timestamp, entries, previousHash, hash, nonce, difficulty };
}

export function recomputeHash(block: Block): string {
  const payload = serializeForHash({
    index: block.index,
    timestamp: block.timestamp,
    entries: block.entries,
    previousHash: block.previousHash,
    nonce: block.nonce,
  });
  return sha256(payload);
}
