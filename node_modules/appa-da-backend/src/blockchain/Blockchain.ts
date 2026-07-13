import { mineBlock, recomputeHash } from './Block.js';
import type { Block, ChainValidationResult, LedgerEntry } from './types.js';

const GENESIS_HASH = '0'.repeat(64);

/**
 * 서버 프로세스 메모리에 상주하는 공유 원장.
 * 데모/과제 목적의 인메모리 구현이며, 프로덕션에서는 LevelDB/PostgreSQL 등의
 * 영속 저장소로 교체하는 것을 권장한다 (docs/ARCHITECTURE.md 참고).
 */
export class Blockchain {
  chain: Block[] = [];
  difficulty: number;
  mempool: LedgerEntry[] = [];

  constructor(difficulty = 3) {
    this.difficulty = difficulty;
    this.chain = [mineBlock(0, [], GENESIS_HASH, this.difficulty)];
  }

  get latestBlock(): Block {
    return this.chain[this.chain.length - 1];
  }

  addToMempool(entry: LedgerEntry): void {
    this.mempool.push(entry);
  }

  mine(): Block {
    const previous = this.latestBlock;
    const block = mineBlock(previous.index + 1, this.mempool, previous.hash, this.difficulty);
    this.chain.push(block);
    this.mempool = [];
    return block;
  }

  validate(): ChainValidationResult {
    for (let i = 0; i < this.chain.length; i += 1) {
      const block = this.chain[i];
      const recalculated = recomputeHash(block);

      if (recalculated !== block.hash) {
        return { valid: false, brokenAtIndex: i, reason: '블록 해시가 내용과 일치하지 않습니다' };
      }
      if (!block.hash.startsWith('0'.repeat(block.difficulty))) {
        return { valid: false, brokenAtIndex: i, reason: 'PoW 난이도 조건 불충족' };
      }
      if (i > 0 && block.previousHash !== this.chain[i - 1].hash) {
        return { valid: false, brokenAtIndex: i, reason: '체인 연결이 끊어졌습니다' };
      }
    }
    return { valid: true, brokenAtIndex: null, reason: null };
  }
}

// 프로세스 전역에서 공유되는 단일 원장 인스턴스
export const sharedLedger = new Blockchain(3);
