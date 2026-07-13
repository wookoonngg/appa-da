import { mineBlock, recomputeHash } from './Block';
import type { Block, ChainValidationResult, LedgerEntry, MiningStats } from '@/types/blockchain';

const GENESIS_HASH = '0'.repeat(64);

export class Blockchain {
  chain: Block[] = [];
  difficulty: number;

  constructor(difficulty = 3) {
    this.difficulty = difficulty;
  }

  /** 최초의 블록(Genesis Block)을 생성한다. */
  async init(): Promise<void> {
    if (this.chain.length > 0) return;
    const { block } = await mineBlock(0, [], GENESIS_HASH, this.difficulty);
    this.chain = [block];
  }

  get latestBlock(): Block {
    return this.chain[this.chain.length - 1];
  }

  /**
   * 대기 중인 거래(화물 문서 / CER 거래)들을 묶어 새 블록으로 채굴하고
   * 체인 끝에 추가한다.
   */
  async addBlock(
    entries: LedgerEntry[],
    onProgress?: (attempts: number) => void,
  ): Promise<{ block: Block; stats: MiningStats }> {
    const previous = this.latestBlock;
    const result = await mineBlock(
      previous.index + 1,
      entries,
      previous.hash,
      this.difficulty,
      onProgress,
    );
    this.chain.push(result.block);
    return result;
  }

  /**
   * 체인 전체 무결성을 검증한다.
   *  1) 각 블록의 저장된 hash가 내용물로부터 실제 재계산한 해시와 같은지
   *  2) 각 블록의 previousHash가 실제 이전 블록의 hash와 일치하는지
   *  3) PoW 난이도 조건(앞자리 0의 개수)을 만족하는지
   * 하나라도 어긋나면 위변조가 발생한 지점을 알려준다.
   */
  async validateChain(): Promise<ChainValidationResult> {
    for (let i = 0; i < this.chain.length; i += 1) {
      const block = this.chain[i];
      const recalculated = await recomputeHash(block);

      if (recalculated !== block.hash) {
        return { valid: false, brokenAtIndex: i, reason: '블록 내용과 저장된 해시가 일치하지 않습니다 (데이터 변조 의심)' };
      }
      if (!block.hash.startsWith('0'.repeat(block.difficulty))) {
        return { valid: false, brokenAtIndex: i, reason: 'Proof-of-Work 난이도 조건을 만족하지 않습니다' };
      }
      if (i > 0 && block.previousHash !== this.chain[i - 1].hash) {
        return { valid: false, brokenAtIndex: i, reason: '이전 블록 해시 연결이 끊어졌습니다 (체인 무결성 훼손)' };
      }
    }
    return { valid: true, brokenAtIndex: null, reason: null };
  }

  /** 데모/교육 목적: 특정 블록의 내용을 강제로 변조해 검증 실패를 재현한다. */
  tamperBlock(index: number, mutate: (entries: LedgerEntry[]) => LedgerEntry[]): void {
    const block = this.chain[index];
    if (!block) return;
    block.entries = mutate(block.entries);
  }

  toJSON(): Block[] {
    return this.chain;
  }
}
