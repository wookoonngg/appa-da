# APPA-DA Frontend

React + TypeScript + Vite + Tailwind CSS. `src/blockchain`에 SHA-256/Proof-of-Work
기반 블록체인 엔진을 직접 구현해 두었고, 백엔드 없이도 브라우저에서 완결적으로 동작합니다.

## 실행

```bash
npm install
npm run dev
```

`http://localhost:5173` 에서 확인할 수 있습니다.

## 폴더 구조

```
src/
├── blockchain/        # 블록체인 코어 (hash, Block, Blockchain, smartContract)
├── types/              # 공용 타입 정의
├── store/               # zustand 전역 상태 (블록체인 엔진 ↔ React 연결)
├── api/                  # 백엔드 연동용 fetch 클라이언트 (선택)
├── components/
│   ├── layout/            # Sidebar, Header, AppLayout
│   ├── dashboard/         # StatsCard
│   ├── blockchain/        # BlockCard, MiningPanel
│   ├── transactions/      # TransactionForm, TransactionList
│   └── cer/                # CerTradingPanel
├── pages/                  # 라우트별 페이지
└── utils/                   # 포맷 헬퍼
```

## 백엔드 연동 (선택)

`.env.example`을 `.env`로 복사하고 `VITE_API_BASE_URL`을 설정하면
`src/api/client.ts`를 통해 백엔드의 공유 원장과 연동할 수 있습니다.
