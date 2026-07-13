# APPA-DA Backend

Node.js + Express + TypeScript API 서버. 프론트엔드와 동일한 해시/PoW 규칙을
Node `crypto` 모듈로 재구현한 공유 원장을 메모리에서 운영합니다.

## 실행

```bash
npm install
cp .env.example .env
npm run dev
```

`http://localhost:4000` 에서 API가 열립니다.

## API 개요

| Method | Path                        | 설명                                   |
|--------|-----------------------------|----------------------------------------|
| GET    | `/api/health`                | 서버 상태 확인                          |
| GET    | `/api/blockchain/chain`      | 전체 체인 조회                          |
| GET    | `/api/blockchain/status`     | 체인 길이 / 난이도 / mempool 크기        |
| POST   | `/api/blockchain/validate`   | 체인 무결성 검증                        |
| POST   | `/api/blockchain/mine`       | mempool의 거래를 묶어 새 블록 채굴       |
| GET    | `/api/transactions`          | 화물(B/L) 거래 목록 (확정 + 대기)        |
| POST   | `/api/transactions`          | 화물 거래 등록 (mempool에 추가)          |
| GET    | `/api/cer-trades`            | CER 거래 목록 (확정 + 대기)              |
| POST   | `/api/cer-trades/evaluate`   | 스마트컨트랙트 배출량 평가 및 거래 트리거 |

## 폴더 구조

```
src/
├── blockchain/     # 해시, PoW 채굴, 체인 검증 (Node crypto 기반)
├── models/          # zod 스키마 + 도메인 로직 (CER 스마트컨트랙트 등)
├── controllers/      # 요청 처리 로직
├── routes/             # Express 라우터
├── middleware/          # 에러 핸들링
├── config/                # 환경 변수
└── index.ts                # 서버 부트스트랩
```

## 프로덕션 전환 시 고려사항

현재는 학습/데모용 인메모리 원장(`sharedLedger`)입니다. 실제 운영 환경에서는
`docs/ARCHITECTURE.md`에 정리된 대로 영속 저장소, 다중 노드 합의, 인증/인가를
추가해야 합니다.
