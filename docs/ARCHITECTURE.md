# 아키텍처 개요

## 배경

본 프로젝트는 IMO(국제해사기구) 발표 "Strategies for Utilizing Blockchain to
Stabilize Sustainable Maritime Transport Systems" (Team APPA-DA)의 ESG 프레임워크를
동작하는 웹 애플리케이션으로 구현한 것입니다.

| ESG 항목 | 문제의식 | 블록체인 해법 | 이 프로젝트의 구현 |
|---|---|---|---|
| **E**fficiency | 종이 기반 문서, 수작업 처리로 인한 비효율·오류 | 해시 체인 + PoW로 문서 위변조 방지 | `블록체인 원장` / `화물 거래` 페이지 |
| **S**tewardship | 강화되는 탄소 규제(IMO 2050 Net-Zero, ETS, 탄소세) | 스마트컨트랙트 기반 CER 자동 거래 | `탄소배출권 거래` 페이지 |
| **G**overnance | 국가 간 정보 비대칭 | 공개 원장(Public Ledger) | `공개 원장 조회` 페이지 |

## 시스템 구성도

```
┌─────────────────────────┐        REST API        ┌──────────────────────────┐
│        Frontend         │ ──────────────────────▶ │         Backend          │
│  React + TS + Tailwind  │ ◀────────────────────── │  Express + TS (Node)     │
│                          │                          │                          │
│  • 로컬 블록체인 엔진     │                          │  • 공유 원장(인메모리)     │
│    (Web Crypto SHA-256)  │                          │    (Node crypto SHA-256)  │
│  • zustand 상태관리        │                          │  • zod 입력 검증           │
│  • 오프라인에서도 완전 동작 │                          │  • 다중 클라이언트 동기화   │
└─────────────────────────┘                          └──────────────────────────┘
```

프론트엔드는 **백엔드 없이도** 완결적으로 동작하도록 설계했습니다. 브라우저
안에서 자체 블록체인 엔진이 돌기 때문에, 시연/로컬 개발 단계에서는 백엔드를
켜지 않아도 해시 계산·PoW 채굴·체인 검증을 모두 확인할 수 있습니다. 여러
사용자가 동일한 원장을 공유해야 하는 단계에서는 백엔드의 공유 원장에
연결합니다.

## 블록체인 데이터 모델

```
Block {
  index          // 블록 순번
  timestamp      // 생성 시각
  entries[]      // CargoTransaction | CerTrade
  previousHash   // 이전 블록 해시 (체인 연결)
  hash           // 현재 블록 해시
  nonce          // PoW 논스값
  difficulty     // 요구 난이도 (앞자리 0의 개수)
}
```

- **해시 함수**: SHA-256. 일방향성(역산 불가)과 충돌 저항성(입력이 조금만
  바뀌어도 완전히 다른 해시)을 만족한다.
- **Proof-of-Work**: `hash`가 `difficulty`개의 `0`으로 시작할 때까지 `nonce`를
  증가시키며 재계산한다. 계산 비용이 크기 때문에 임의 조작이 어렵다.
- **체인 검증**: 각 블록에 대해 (1) 저장된 해시 재계산 일치 여부, (2) PoW 조건
  충족 여부, (3) `previousHash`가 실제 이전 블록의 해시와 일치하는지를 순서대로
  검사한다. 하나라도 어긋나면 위변조 지점을 즉시 특정한다.

## CER 스마트컨트랙트 로직 (Stewardship)

```
delta = 실제 배출량 - 예측 배출량(SARIMA 스타일)

|delta| < 예측치의 1%  → 거래 트리거 안 함
delta > 0              → CER 매수(BUY) : 초과 배출분만큼 매수
delta < 0              → CER 매도(SELL) : 절감분만큼 매도
```

발표 대본에서 언급된 "Python + Ganache" 프로토타입의 개념(실시간 배출량 데이터
분석 → 예측 규칙에 따른 자동 매수/매도)을 TypeScript로 재구현했습니다.

## 향후 확장 방향 (프로덕션 전환 시)

1. **영속 저장소**: 인메모리 배열 → PostgreSQL/LevelDB + 블록 파일 스냅샷
2. **실제 블록체인 네트워크 연동**: Hyperledger Fabric, Ethereum L2, 또는
   Ganache 기반 프라이빗 네트워크에 스마트컨트랙트(Solidity)로 이식
3. **다중 노드 합의**: 현재는 단일 프로세스 원장 → P2P 노드 간 체인 동기화
   및 최장 체인 규칙(longest chain rule) 도입
4. **인증/인가**: 선사·화주·항만·규제기관별 역할 기반 접근 제어(RBAC)
5. **실시간 배출량 데이터 연동**: IoT 센서/AIS 데이터를 SARIMA 등 시계열
   모델에 연결해 `predictedEmission`을 실시간 산출
