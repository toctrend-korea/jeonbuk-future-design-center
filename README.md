# 전북미래설계센터 (Jeonbuk Future Design Center)

첨부 컨셉 이미지를 기반으로 제작한 Next.js 14 (App Router) + Tailwind CSS 웹사이트입니다.

## 시작하기

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 접속.

프로덕션 빌드 확인:

```bash
npm run build
npm run start
```

## 구조

- `app/` — 페이지 (App Router). 메인 + 8개 서브페이지(센터소개, 프로젝트(P) 목록/상세, 브리프(B) 목록/상세, 프로젝트 브리핑, 진행현황, 전문가 자문, 자료실, 문의)
- `components/` — Header, Footer, ProjectCard, BriefCard, VideoCard, ProgressBar, StatusBadge 등 공용 컴포넌트
- `data/` — 프로젝트·브리프·업데이트·전문가 목데이터 (현재는 정적 JS 객체, 추후 API/DB 연동 지점)
- `tailwind.config.js` — 컨셉 이미지의 컬러 시스템(navy, primary, cyan, green, orange, accent) 및 Pretendard 폰트 설정

## 참고사항 (다음 작업 시)

- 목데이터 8개 프로젝트 중 P004, P005는 원본 이미지 썸네일 텍스트가 판독이 어려워 컨셉에 맞춰 임의로 채웠습니다. 실제 프로젝트명으로 `data/projects.js`에서 교체해 주세요.
- 이미지·영상은 실제 파일 대신 그라디언트 플레이스홀더로 대체했습니다. `components/ProjectCard.js`, `BriefCard.js`, `VideoCard.js`의 그라디언트 영역을 실제 `<Image>`/`<video>`로 교체하면 됩니다.
- 문의하기 폼과 뉴스레터 구독 폼은 프론트엔드만 구현되어 있고 실제 전송 로직은 없습니다.
- Pretendard 폰트는 jsDelivr CDN(`app/globals.css`)에서 불러옵니다. 오프라인/사내망 배포 시 로컬 폰트로 교체가 필요할 수 있습니다.

이 폴더를 그대로 Claude Code(`claude` 명령)에서 열어 이어서 작업할 수 있습니다.
