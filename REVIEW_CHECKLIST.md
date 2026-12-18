# 홈페이지 검토 및 후속 작업

2026-12-18 대화의 사용자 결정 기준. 공개 사이트 배포 전 로컬 수정 상태.

## 반영 완료

- [x] ACCV RT-NeLF에 공식 프로젝트 페이지 및 해당 페이지의 Paper PDF 링크 추가. 페이지에서 코드 저장소는 확인되지 않아 Code 버튼은 미추가.

- [x] 미국 동적 메시 특허를 `미국 출원 US19/003,787 · 출원일 2024.12.27`로 표시.
- [x] IEEE MultiMedia 논문을 `vol. 33, no. 1, pp. 107–117, Jan.–Mar. 2026` 정식 권호 기준으로 수정.

- [x] 논문 제목 `compsed` → `Composed`, 학회 약칭 `ICT-CSCC` → `ITC-CSCC`.
- [x] 논문 제목 `inn the HEVC` → `in the HEVC`.
- [x] 국내 논문 제목 `메모리 효율 성 이 높 은` → `메모리 효율성이 높은`.
- [x] 뉴스 본문 `뉴럴라이트필드의 실시간 스트리밍 관련논문` 표현 정리.
- [x] 교수 영문 직급을 Assistant Professor(조교수)로 통일.
- [x] 현재 데이터의 학생 영문 표기를 Ingyu, Kim으로 통일.
- [x] Home 압축 GIF 캡션에 ‘압축 과정 시각화’ 명시.
- [x] Home 및 Contact의 합의된 국문화·모집 안내·연구분야·시연 구성 반영.

## 확인 대기 — 임의 변경하지 않음

- [ ] **국내 특허번호 중복**: ‘마이크로 이미지 생성 방법 및 그 장치’와 ‘시간적 인접성 및 공간적 인접성을 동시에 이용한 라이트 필드 압축 방법 및 장치’에 모두 `10-2026-0082430`이 기재됨. 실제 출원/등록번호를 사용자 확인 후 수정.
- [ ] **Research 소개 분류**: 기존 `three axes` 설명과 Home의 4대 연구분야 간 관계 검토. 사용자 요청으로 Research 페이지는 현재 유지. 구조 개편은 진행하지 않음.
- [ ] **Home 메타 설명**: `index.html`의 `<meta name="description">`은 화면 본문이 아닌 검색엔진용 요약. 기존 XR·3D 중심 문구의 변경 여부 결정 대기.

## 유지 결정 — 재수정 대상 아님

- 연구장려금 뉴스의 `2025.09.04` 게시일 및 본문의 `2026년도` 사업: 사용자 확인에 따라 그대로 유지.
- Publications의 `All lab publications` 소개: 그대로 유지.
- Home의 `Latest papers` 제목: 기존 영문 유지.
- Research 페이지: 현재 구성과 내용 유지. 확인 대기 목록의 분류 설명 외 추가 개편 계획 없음.

## 다음 페이지 작업: Publications

Research는 유지하며, 다음 페이지 검토·개선 대상은 Publications. 로딩 보완·사실 확인 항목과 페이지 작업 순서를 구분함.

- [x] Publications 초안: 상단 Selected Publications 3개 카드, 큰 썸네일, 국문 연구 요약, 석사과정 제1저자 성과, 확인된 Paper·Code·Project 링크 표시. 기존 75개 전체 목록과 5개 분류, `All lab publications` 소개 유지. Demo 등 미확인 링크는 생성하지 않음.

## 별도 후속 작업

- [ ] 로딩 안정성: WebGL 초기화 실패 시 본문 유지, 폰트 대기 시간 제한. 정상 환경의 반복 로딩은 통과했으나 실패 조건에서 취약점이 확인됨.
- [x] ECCV EGGS 공식 Paper DOI 연결: https://doi.org/10.1007/978-3-032-37595-7_28
- [ ] Publications: ACCV의 Code 저장소 확인 및 나머지 외부 논문 링크·서지정보 전수 대조.
- [x] Members 교수 프로필 최종 구성: 사진·기존 소개 아래 전체 너비로 Position~Office 및 링크 배치. Education 3건을 각 한 줄로 간소화. Google Scholar·Faculty Profile 유지. 경력·Selected Achievements·CV는 사용자 요청으로 제외.
- 학생 이름 표시 순서·관심사·구성 및 News 페이지는 사용자 요청으로 현행 유지. 교수 소개 본문 국문화 등 추가 변경 없음.
- [ ] News: 국문 제목 우선 표시 및 논문·프로젝트 연결은 필요 시 별도 검토.
- [ ] 연구 환경: 실제 공간·장비·활동 사진 확보 시 보완.
- [ ] 공개 전 전체 링크·이미지·모바일 및 최종 콘텐츠 점검.
- [ ] 하이그래드넷 등록 내용과 홈페이지 일치 확인 및 배포.

교수 이력 출처: https://icte.seoultech.ac.kr/intro/prof/faculty?menu=78329&profidx=02669&togo=list
Google Scholar(사용자 제공): https://scholar.google.com/citations?user=Mjue0BkAAAAJ&hl=ko
