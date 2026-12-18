// Home — Compact Editorial (English-first)
// The Interactive Contents block now supports carousel-like variants
// (currently: "room point cloud" and "lab logo point cloud").

const { useState: hm_useState } = React;

function Home() {
  const news = (window.NEWS || []).slice(0, 3);

  // Publications on Home = curated list (not automatically the latest).
  const featuredIds = window.PUBLICATIONS_HOME_FEATURED || [];
  const pubs = featuredIds
    .map(id => (window.PUBLICATIONS || []).find(p => p.id === id))
    .filter(Boolean);

  const researchAreas = [
    {
      title: '컴퓨터 비전 및 3D/4D 공간 표현',
      titleEn: 'Computer Vision & 3D/4D Representation',
      description: '사진과 영상에서 장면의 구조를 이해하고 넓은 공간을 정밀하게 재구성합니다. 이를 다양한 위치와 방향에서 자유롭게 탐색하는 기술과 움직이는 장면의 4D 공간 표현을 연구합니다.',
      topics: ['3D/4D 재구성', '자유시점 합성', 'NeRF', 'Gaussian Splatting'],
      images: [
        { src: 'assets/Research/showroom-view-01.gif', alt: '자동차 전시장의 긴 통로에서 시점을 이동하며 양쪽 전시 구역을 둘러보는 모습' },
        { src: 'assets/Research/showroom-view-02.gif', alt: '자동차 전시장의 다른 구역으로 시점을 이동하며 연결된 넓은 공간을 둘러보는 모습' }
      ],
      caption: '연구 시연 · 뉴럴라이트필드 기반 공간 재구성 및 자유시점으로 둘러보는 모습'
    },
    {
      title: '생성형 AI 및 미디어 처리',
      titleEn: 'Generative AI & Media Processing',
      description: 'AI로 이미지·영상·3D 콘텐츠를 생성하고 사용자의 의도에 맞게 편집·변환합니다. 손상되거나 흐릿한 영상을 복원하고 해상도와 화질을 높이는 지능형 미디어 처리 기술을 연구합니다.',
      topics: ['생성형 AI', '미디어 편집', '영상 복원', '프로젝터·증강현실'],
      image: 'assets/Research/snapsar-generative-media.gif',
      caption: '연구 시연 · SnapSAR — 프로젝터로 실제 물체 표면에 다양한 콘텐츠를 투사하는 모습',
      imageAlt: '프로젝터로 실제 상자 표면에 콘텐츠를 투사하여 수족관 등으로 변화시키는 SnapSAR 시연'
    },
    {
      title: '미디어 압축 및 전송',
      titleEn: 'Media Compression & Streaming',
      description: '영상과 3D 장면의 시각적 품질을 유지하면서 데이터 용량과 전송 부담을 줄입니다. 고품질 미디어를 다양한 기기에서 빠르게 재생하기 위한 AI 기반 압축과 실시간 스트리밍 기술을 연구합니다.',
      topics: ['영상·3D 코덱', 'AI 기반 압축', '신경망 표현 압축', '스트리밍'],
      image: 'assets/Research/acmmm-compression-flow.gif',
      fitImage: true,
      caption: '압축 과정 시각화 · 라이트필드 압축 (ACM Multimedia)',
      imageAlt: 'ACM Multimedia 논문의 Overview 위에서 선택 시점 압축, 시점 합성, 잔차 계산, 재배열, 압축 출력 단계가 차례로 강조되고 점이 이동하는 애니메이션'
    },
    {
      title: 'XR 및 차세대 디스플레이',
      titleEn: 'XR & Next-Generation Displays',
      description: '가상 공간을 자유롭게 탐색하고 현실에 디지털 콘텐츠를 더하는 XR 기술을 연구합니다. 라이트필드 등 차세대 디스플레이를 위한 실감형 렌더링과 사용자 움직임에 반응하는 상호작용을 다룹니다.',
      topics: ['AR · VR', '공간 컴퓨팅', '상호작용', '라이트필드 디스플레이'],
      image: 'assets/Research/xr-sequential-demo.gif',
      fitImage: true,
      imageAlt: 'VR 헤드셋과 컨트롤러 사용 모습에 이어 사용자 시점의 전시장 탐색 화면을 순서대로 보여주는 시연',
      caption: '연구 시연 · VR 기기 사용 모습 → 사용자 시점의 가상 전시장 탐색'
    }
  ];

  // Ongoing research: pick the first 3 in equal-size cells.
  const projects = (window.PROJECTS || []).slice(0, 3);

  // Interactive contents carousel — two scenes:
  //   0: "The Room" — inside-of-a-box point cloud, references our capture rigs
  //   1: "IM Monogram" — our lab mark rendered as a point cloud (per user request)
  const CONTENTS = [
    { key: 'room',  label: 'FIG.01 — Point Cloud · Interactive Demo', style: 'points', caption: 'A procedurally generated point cloud illustrating a room-like space.' },
    { key: 'logo',  label: 'FIG.02 — 3D Gaussian Splatting', style: 'logo', caption: 'High-fidelity neural rendering of our laboratory space.' }
  ];
  const [contentIdx, setContentIdx] = hm_useState(0);
  const cur = CONTENTS[contentIdx];

  return (
    <div className="hm-root">
      <style>{`
        /* HERO */
        .hm-hero { padding: 56px 0 72px; }
        .hm-hero-grid {
          display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 56px; align-items: stretch;
          min-height: 340px;
        }
        .hm-hero-copy { display: flex; flex-direction: column; justify-content: center; }
        .hm-hero-title {
          font-family: 'Fraunces', serif; font-weight: 400;
          font-size: clamp(48px, 6.2vw, 92px); line-height: 0.95; letter-spacing: -0.03em;
          margin: 0 0 28px;
        }
        .hm-hero-title em { font-style: italic; font-weight: 300; color: var(--accent); }
        .hm-hero-lead { font-size: 16.5px; line-height: 1.6; color: var(--ink); margin: 0 0 28px; word-break: keep-all; }
        .hm-hero-meta { display: flex; gap: 20px; align-items: center; flex-wrap: wrap; }
        #research-areas { scroll-margin-top: 150px; }

        /* Interactive contents viewer */
        .hm-hero-3d {
          position: relative;
          background: linear-gradient(180deg, #10121a 0%, #050810 100%);
          border-radius: 4px;
          overflow: hidden;
          height: auto;
          min-height: 340px; /* 처음부터 무조건 340px로 렌더링되게 강제 */
        }
        .hm-hero-3d-label {
          position: absolute; top: 16px; left: 16px; z-index: 2;
          color: rgba(246,244,239,0.65); pointer-events: none;
        }
        .hm-hero-3d-hint {
          position: absolute; top: 16px; right: 16px; z-index: 2;
          color: rgba(246,244,239,0.55); pointer-events: none;
          display: flex; align-items: center; gap: 8px;
        }
        .hm-hero-3d-hint .dot { width: 6px; height: 6px; background: rgba(246,244,239,0.4); border-radius: 50%; animation: hmBlink 1.6s infinite; }
        @keyframes hmBlink { 0%,100% { opacity: 0.3; } 50% { opacity: 1; } }

        .hm-hero-3d-caption {
          position: absolute; bottom: 56px; left: 20px; right: 20px; z-index: 2;
          color: rgba(246,244,239,0.75); font-size: 12.5px;
          font-family: 'Pretendard Variable', sans-serif;
          pointer-events: none;
        }

        /* Carousel dots */
        .hm-dots {
          position: absolute; bottom: 18px; left: 0; right: 0; z-index: 3;
          display: flex; justify-content: center; gap: 10px;
        }
        .hm-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: rgba(246,244,239,0.25);
          border: none; cursor: pointer; padding: 0;
          transition: background 0.2s, transform 0.2s;
        }
        .hm-dot:hover { background: rgba(246,244,239,0.55); }
        .hm-dot.active { background: rgba(246,244,239,0.95); transform: scale(1.15); }
        .hm-dots-labels {
          position: absolute; bottom: 40px; left: 0; right: 0; z-index: 3;
          text-align: center;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase;
          color: rgba(246,244,239,0.55);
        }

        /* SNAPSHOT BAR */
        /*
        .hm-snapshot {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 0;
          padding: 32px 0;
          border-top: 1px solid rgba(22,23,27,0.15);
          border-bottom: 1px solid rgba(22,23,27,0.15);
        }
        .hm-snap-cell { padding: 4px 20px; border-left: 1px solid rgba(22,23,27,0.12); }
        .hm-snap-cell:first-child { border-left: none; padding-left: 0; }
        .hm-snap-label { color: var(--muted); margin-bottom: 8px; }
        .hm-snap-value { font-family: 'Fraunces', serif; font-size: 26px; letter-spacing: -0.015em; line-height: 1.2; }
        .hm-snap-value em { font-style: italic; color: var(--accent); font-weight: 400; }
        */

        /* Latest News */
        .hm-news-list { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; padding: 8px 0 32px; }
        .hm-news-item { cursor: pointer; display: block; color: inherit; }
        .hm-news-thumb { aspect-ratio: 4/3; overflow: hidden; background: #ddd; border-radius: 2px; margin-bottom: 16px; }
        .hm-news-thumb img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s; filter: saturate(0.85); }
        .hm-news-item:hover .hm-news-thumb img { transform: scale(1.03); filter: saturate(1); }
        .hm-news-meta { display: flex; gap: 10px; align-items: center; margin-bottom: 8px; }
        .hm-news-date { color: var(--muted); }
        .hm-news-tag { padding: 2px 8px; border: 1px solid rgba(22,23,27,0.2); border-radius: 2px; font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink); }
        .hm-news-title { font-family: 'Fraunces', serif; font-size: 19px; line-height: 1.3; letter-spacing: -0.015em; font-weight: 400; margin: 0 0 6px; }
        .hm-news-excerpt { color: var(--muted); font-size: 13.5px; line-height: 1.5; }

        /* Latest Publications — thumbnail cards */
        .hm-pubs-list { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; padding: 8px 0 32px; }
        .hm-pub-card {
          display: block; color: inherit; cursor: pointer;
          border: 1px solid rgba(22,23,27,0.1);
          border-radius: 2px;
          overflow: hidden;
          background: var(--paper);
          transition: border-color 0.2s, transform 0.3s;
        }
        .hm-pub-card:hover { border-color: rgba(22,23,27,0.35); transform: translateY(-2px); }
        .hm-pub-thumb {
          aspect-ratio: 16/10; overflow: hidden; position: relative;
          background: #ffffff;
          display: flex; align-items: center; justify-content: center;
          border-bottom: 1px solid rgba(22,23,27,0.05); /* 카드 내용과 분리선 역할 */
        }
        .hm-pub-thumb img {
          width: 100%; height: 100%;
          object-fit: contain;
          filter: saturate(1) brightness(1); transition: transform 0.6s;
        }
        .hm-pub-card:hover .hm-pub-thumb img { transform: scale(1.04); filter: saturate(1) brightness(1); }
        .hm-pub-badge {
          position: absolute; top: 12px; left: 12px;
          padding: 3px 8px; background: var(--accent); color: var(--paper);
          font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase;
          border-radius: 2px;
        }
        .hm-pub-badge.hl { background: var(--accent-2); }
        .hm-pub-body { padding: 20px 20px 22px; }
        .hm-pub-venue-line { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
        .hm-pub-venue { color: var(--muted); }
        .hm-pub-year { font-family: 'Fraunces', serif; font-size: 16px; color: var(--muted); }
        .hm-pub-title { font-family: 'Fraunces', serif; font-size: 18px; line-height: 1.3; letter-spacing: -0.015em; margin: 0 0 6px; font-weight: 400; }
        .hm-pub-authors { font-size: 12.5px; color: var(--muted); }

        /* Recruitment within the hero introduction */
        .hm-hero-recruit { margin-bottom: 20px; padding-top: 16px; border-top: 1px solid rgba(27,54,93,0.2); }
        .hm-hero-recruit-label { color: var(--accent); font-size: 16.5px; line-height: 1.6; font-weight: 600; margin: 0 0 7px; word-break: keep-all; }
        .hm-hero-recruit p { margin: 0; font-size: 16.5px; line-height: 1.6; color: var(--ink); word-break: keep-all; }

        /* Research areas */
        .hm-areas-grid {
          display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px; padding: 16px 0 40px;
        }
        .hm-area-card {
          padding: 28px; border: 1px solid rgba(22,23,27,0.12);
          border-radius: 3px; background: var(--paper);
          display: flex; flex-direction: column; gap: 16px; min-width: 0;
        }
        .hm-area-number { color: var(--accent); }
        .hm-area-title {
          font-size: 23px; font-weight: 500; letter-spacing: -0.025em;
          margin: 0; line-height: 1.45; word-break: keep-all;
        }
        .hm-area-en { display: block; margin-top: 6px; font-size: 12px; font-weight: 400; line-height: 1.5; letter-spacing: 0; color: var(--muted); }
        .hm-area-desc { font-size: 14.5px; line-height: 1.85; color: var(--ink); margin: 0; word-break: keep-all; overflow-wrap: anywhere; }
        .hm-area-topics { display: flex; flex-wrap: wrap; align-content: flex-start; gap: 8px; min-height: 64px; padding: 0; margin: 0; list-style: none; }
        .hm-area-topics li { padding: 4px 10px; border: 1px solid rgba(27,54,93,0.16); border-radius: 999px; background: rgba(27,54,93,0.035); color: var(--accent); font-size: 12px; line-height: 1.5; }
        .hm-area-figure { margin: 0; margin-top: auto; padding-top: 8px; }
        .hm-area-thumb { display: block; background: #fff; border-radius: 2px; overflow: hidden; }
        .hm-area-thumb img { display: block; width: 100%; height: 200px; object-fit: contain; }
        .hm-area-thumb img.hm-area-animation { height: 200px; object-fit: cover; object-position: center; }
        .hm-area-thumb img.hm-area-animation--fit { object-fit: contain; background: #000; }
        .hm-area-gallery { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; border-radius: 2px; overflow: hidden; }
        .hm-area-gallery img { display: block; width: 100%; height: 200px; object-fit: cover; }
        .hm-area-caption { margin-top: 9px; color: var(--muted); font-size: 11.5px; line-height: 1.6; word-break: keep-all; }

        @media (max-width: 900px) {
          /* 히어로 섹션 세로로 배치 및 높이 자동화 */
          .hm-hero-grid { grid-template-columns: 1fr; height: auto; gap: 32px; }
          .hm-hero-3d { min-height: 280px; height: 280px; }

          /* 모바일 글자 크기 최적화 */
          .hm-hero-title { font-size: clamp(40px, 10vw, 56px); margin-bottom: 20px; }
          .hm-hero-lead, .hm-hero-recruit-label, .hm-hero-recruit p { font-size: 15px; }

          /* 뉴스, 논문, 연구분야 카드를 모바일에서 1열로 변경 */
          .hm-news-list, .hm-pubs-list, .hm-areas-grid { grid-template-columns: 1fr; gap: 24px; }
          .hm-root .im-section-head { display: flex; flex-wrap: wrap; gap: 16px 24px; }
          .hm-root .im-section-head .im-section-link { margin-left: auto; }

        }
      `}</style>

      {/* HERO */}
      <section className="im-section hm-hero" data-screen-label="Hero">
        <div className="hm-hero-grid">
          <div className="hm-hero-copy">
            <h1 className="hm-hero-title">
              Where <em>imagination</em>
              <br />meets computation.
            </h1>
            <p className="hm-hero-lead">
              인공지능, 컴퓨터 비전, 컴퓨터 그래픽스 및 영상처리를 바탕으로 차세대 미디어 기술을 연구합니다.
              미디어 생성·편집부터 3D/4D 공간 재구성, 압축·전송, 렌더링과 XR까지 연구 영역을 넓혀갑니다.
            </p>
            <div className="hm-hero-recruit">
              <div className="hm-hero-recruit-label">대학원생·학부연구생 모집 · 함께 배우고 연구할 동료를 찾습니다.</div>
              <p>
                대학원 진학이나 학부연구생 활동이 궁금하다면 편하게 연락해 주세요.
                함께 배우고 연구하는 데 관심 있는 분들을 환영합니다.
                방문연구와 공동연구 문의도 환영합니다.
              </p>
            </div>
            <div className="hm-hero-meta">
              <a className="im-cta" href="contact.html">
                연구실 지원·문의 <span>→</span>
              </a>
              <a className="im-cta-ghost" href="#research-areas">연구분야 살펴보기 ↓</a>
            </div>
          </div>

          {/* Interactive contents viewer — carousel */}
          <div className="hm-hero-3d" data-screen-label="Interactive Contents">
            <span className="hm-hero-3d-label im-mono">{cur.label}</span>
            <span className="hm-hero-3d-hint im-mono">
              <span className="dot"></span>
              Drag to rotate
            </span>

            {/* re-key so hero3d fully remounts on switch */}
            <Hero3D key={cur.key} style={cur.style} accent="#4a7fbc" bg="transparent" fill />

            <div className="hm-hero-3d-caption">{cur.caption}</div>
            <div className="hm-dots-labels">
              {String(contentIdx + 1).padStart(2, '0')} / {String(CONTENTS.length).padStart(2, '0')}
            </div>
            <div className="hm-dots">
              {CONTENTS.map((c, i) => (
                <button
                  key={c.key}
                  className={`hm-dot ${i === contentIdx ? 'active' : ''}`}
                  onClick={() => setContentIdx(i)}
                  aria-label={c.label}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Snapshot */}
        {/*
        <div className="hm-snapshot">
          <div className="hm-snap-cell">
            <div className="hm-snap-label im-mono">Latest Venue</div>
            <div className="hm-snap-value"><em>{pubs[0]?.venue || '—'}</em> · {pubs[0]?.year || ''}</div>
          </div>
          <div className="hm-snap-cell">
            <div className="hm-snap-label im-mono">Publications</div>
            <div className="hm-snap-value">{(window.PUBLICATIONS || []).length}<span style={{color:'var(--muted)'}}> papers</span></div>
          </div>
          <div className="hm-snap-cell">
            <div className="hm-snap-label im-mono">Active Projects</div>
            <div className="hm-snap-value">{(window.PROJECTS || []).filter(p => p.ongoing).length}<span style={{color:'var(--muted)'}}> ongoing</span></div>
          </div>
          <div className="hm-snap-cell">
            <div className="hm-snap-label im-mono">Members</div>
            <div className="hm-snap-value">{(window.MEMBERS || []).length}<span style={{color:'var(--muted)'}}> researchers</span></div>
          </div>
        </div>
        */}
      </section>

      {/* Latest News */}
      <section className="im-section" data-screen-label="Latest News">
        <div className="im-section-head">
          <span className="im-mono im-section-mono">§ 01 — UPDATES</span>
          <h2 className="im-section-title">Latest <em>news</em></h2>
          <a className="im-section-link" href="news.html">소식 전체 보기 →</a>
        </div>
        <div className="hm-news-list">
          {news.map((n, i) => (
            <a key={i} className="hm-news-item" href="news.html">
              <div className="hm-news-thumb"><img src={n.image} alt="" /></div>
              <div className="hm-news-meta">
                  <span className="im-mono hm-news-date">{n.date}</span>
                  {(Array.isArray(n.tag) ? n.tag : [n.tag]).map((t, tidx) => (
                    <span key={tidx} className="im-mono hm-news-tag">{t}</span>
                  ))}
                </div>
              <h3 className="hm-news-title">{n.titleKo || n.title}</h3>
              <p className="hm-news-excerpt">{n.excerpt}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Featured Publications */}
      <section className="im-section" data-screen-label="Featured Publications">
        <div className="im-section-head">
          <span className="im-mono im-section-mono">§ 02 — Featured Publications</span>
          <h2 className="im-section-title">Latest <em>papers</em></h2>
          <a className="im-section-link" href="publications.html">전체 연구성과 보기 →</a>
        </div>
        <div className="hm-pubs-list">
          {pubs.map((p, i) => (
            <a key={i} className="hm-pub-card" href={p.paper || 'publications.html'}
               target={p.paper ? '_blank' : undefined}
               rel={p.paper ? 'noopener' : undefined}>
              <div className="hm-pub-thumb">
                <img src={p.image} alt="" />
                {p.tag && <span className={`im-mono hm-pub-badge ${p.tag === 'highlight' ? 'hl' : ''}`}>{p.tag}</span>}
              </div>
              <div className="hm-pub-body">
                <div className="hm-pub-venue-line">
                  <span className="im-mono hm-pub-venue">{p.venue}</span>
                  <span className="hm-pub-year">{p.year}</span>
                </div>
                <h3 className="hm-pub-title">{p.title}</h3>
                <div className="hm-pub-authors">{p.authors}</div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Research Areas (연구 분야) */}
      <section className="im-section" id="research-areas" data-screen-label="Research Areas">
        <div className="im-section-head">
          <div className="im-mono im-section-mono">§ 03 — FOCUS</div>
          <h2 className="im-section-title">Research <em> areas</em></h2>
          <a className="im-section-link" href="research.html">연구과제 살펴보기 →</a>
        </div>

        <div className="hm-areas-grid">
          {researchAreas.map((area, index) => {
            const publication = area.publicationId && (window.PUBLICATIONS || []).find(p => p.id === area.publicationId);
            const areaImage = area.image || (publication && publication.image);
            return (
              <article className="hm-area-card" key={area.titleEn}>
                <span className="hm-area-number im-mono">0{index + 1}</span>
                <h3 className="hm-area-title">
                  {area.title}
                  <span className="hm-area-en" lang="en">{area.titleEn}</span>
                </h3>
                <p className="hm-area-desc">{area.description}</p>
                <ul className="hm-area-topics">
                  {area.topics.map(topic => <li key={topic}>{topic}</li>)}
                </ul>
                {(areaImage || area.images) && (
                  <figure className="hm-area-figure">
                    {area.images ? (
                      <div className="hm-area-gallery">
                        {area.images.map(image => (
                            <img key={image.src} src={image.src} alt={image.alt} loading="lazy" width="400" height="399" />
                        ))}
                      </div>
                    ) : publication ? (
                    <a className="hm-area-thumb" href={publication.paper || 'publications.html'}
                       aria-label={`${publication.title} 논문 보기`}>
                      <img src={areaImage} alt={area.imageAlt} loading="lazy" width="800" height="400" />
                    </a>
                    ) : (
                      <div className="hm-area-thumb">
                        <img className={`hm-area-animation${area.fitImage ? ' hm-area-animation--fit' : ''}`} src={areaImage} alt={area.imageAlt} loading="lazy" width="480" height={area.fitImage ? 200 : 300} />
                      </div>
                    )}
                    <figcaption className="hm-area-caption">{area.caption}</figcaption>
                  </figure>
                )}
              </article>
            );
          })}
        </div>
      </section>



    </div>
  );
}

window.Home = Home;
