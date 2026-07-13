import { sha256, serializeForHash } from './hash';
import type { Block as BlockType, LedgerEntry, MiningStats } from '@/types/blockchain';

/**
 * Proof-of-Work: 새 블록을 체인에 추가하려면 특정 조건(난이도)을 만족하는
 * 해시값을 찾아야 한다. 조건은 "해시값 앞부분이 difficulty 개수만큼 0으로
 * 시작해야 한다"는 것으로, nonce를 바꿔가며 조건을 만족할 때까지 반복 계산한다.
 * 이 과정이 체인의 보안성을 높이고 임의 조작을 어렵게 만든다.
 */
export async function mineBlock(
  index: number,
  entries: LedgerEntry[],
  previousHash: string,
  difficulty: number,
  onProgress?: (attempts: number) => void,
): Promise<{ block: BlockType; stats: MiningStats }> {
  const timestamp = new Date().toISOString();
  const target = '0'.repeat(difficulty);
  let nonce = 0;
  let hash = '';
  const start = performance.now();

  // eslint-disable-next-line no-constant-condition
  while (true) {
    const payload = serializeForHash({ index, timestamp, entries, previousHash, nonce });
    hash = await sha256(payload);
    if (hash.startsWith(target)) break;
    nonce += 1;
    if (onProgress && nonce % 200 === 0) onProgress(nonce);
    // UI 스레드가 막히지 않도록 주기적으로 양보한다.
    if (nonce % 500 === 0) await new Promise((r) => setTimeout(r, 0));
  }

  const elapsedMs = performance.now() - start;

  return {
    block: { index, timestamp, entries, previousHash, hash, nonce, difficulty },
    stats: { attempts: nonce, elapsedMs },
  };
}

/** 블록의 해시가 저장된 내용과 실제로 일치하는지 재계산해서 검증한다. */
export async function recomputeHash(block: BlockType): Promise<string> {
  const payload = serializeForHash({
    index: block.index,
    timestamp: block.timestamp,
    entries: block.entries,
    previousHash: block.previousHash,
    nonce: block.nonce,
  });
  return sha256(payload);
}
