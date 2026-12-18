// Contact — Korean recruitment guidance with shared editorial styling.
function ContactPage() {
  const info = window.LAB_INFO;
  const support = [
    { title: '장학금 및 연구참여 지원', text: '대학원 장학금과 연구과제 참여에 따른 인건비를 지원하여, 학생들의 학업과 연구 활동을 뒷받침합니다.' },
    { title: '학술 활동 및 연구 지도', text: '국내외 학회 참가와 논문 발표를 지원하며, 국제학회·학술지 논문 연구와 주제 발굴, 논문 작성 및 진로 설계를 지도합니다.' },
    { title: '연구 장비 및 컴퓨팅 환경', text: '고성능 GPU 서버와 연구용 컴퓨팅 환경을 지원하며, XR 기기와 3D 디스플레이 등 실감미디어 연구 장비를 제공합니다.' },
    { title: '연구 프로젝트 참여', text: '국가 연구개발 과제와 산학협력 프로젝트에 참여하며, 실제 연구 문제를 탐구하고 연구 경험을 쌓을 기회를 제공합니다.' }
  ];

  return (
    <div className="cp-root">
      <style>{`
        .cp-root { word-break: keep-all; overflow-wrap: anywhere; }
        .cp-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 60px; padding: 24px 0 48px; }
        .cp-root h2 { font-size: 25px; font-weight: 500; line-height: 1.45; letter-spacing: -0.025em; margin: 0 0 24px; }
        .cp-root h3 { font-size: 17px; font-weight: 500; line-height: 1.5; margin: 0 0 12px; }
        .cp-row { display: grid; grid-template-columns: 90px minmax(0, 1fr); gap: 20px; padding: 12px 0; border-top: 1px solid rgba(22,23,27,0.12); font-size: 15px; line-height: 1.8; }
        .cp-row:last-child { border-bottom: 1px solid rgba(22,23,27,0.12); }
        .cp-row dt { color: var(--muted); margin: 0; }
        .cp-row dd { margin: 0; }
        .cp-email { text-decoration: underline; text-underline-offset: 4px; }
        .cp-note { font-size: 16px; line-height: 1.85; margin: 0 0 22px; }
        .cp-resources { display: flex; flex-wrap: wrap; gap: 14px 28px; margin-top: 24px; }
        .cp-resources a { font-size: 14px; border-bottom: 1px solid var(--ink); padding-bottom: 3px; }
        .cp-admission { margin: 18px 0 0; font-size: 13px; line-height: 1.8; color: var(--muted); }
        .cp-support { padding-top: 36px; border-top: 1px solid rgba(22,23,27,0.2); }
        .cp-support-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
        .cp-support-item { padding: 26px 28px; border: 1px solid rgba(22,23,27,0.12); border-radius: 3px; }
        .cp-support-item h3 { color: var(--accent); }
        .cp-support-item p { margin: 0; font-size: 15px; line-height: 1.85; color: var(--muted); }
        @media (max-width: 820px) {
          .cp-grid { grid-template-columns: 1fr; gap: 40px; padding: 16px 0 36px; }
          .cp-support-grid { grid-template-columns: 1fr; gap: 16px; }
          .cp-support-item { padding: 22px; }
          .cp-root h2 { font-size: 23px; margin-bottom: 20px; }
        }
        @media (max-width: 420px) {
          .cp-row { grid-template-columns: 1fr; gap: 3px; }
        }
      `}</style>

      <section className="im-section" data-screen-label="Contact Header">
        <div className="im-page-header">
          <div className="breadcrumb im-mono">Home / Contact</div>
          <h1><em>Contact</em></h1>
          <p className="sub">대학원 진학, 학부연구생 활동, 방문연구와 공동연구가 궁금하다면 편하게 연락해 주세요.</p>
        </div>
      </section>

      <section className="im-section" data-screen-label="Contact Info">
        <div className="cp-grid">
          <div>
            <h2>연구실 연락처</h2>
            <dl style={{ margin: 0 }}>
              <div className="cp-row"><dt>연구실</dt><dd>{info.nameKo} · {info.advisor} 교수</dd></div>
              <div className="cp-row"><dt>소속</dt><dd>{info.affiliation} {info.department}</dd></div>
              <div className="cp-row"><dt>주소</dt><dd>{info.officeKo}</dd></div>
              <div className="cp-row"><dt>이메일</dt><dd><a className="cp-email" href={`mailto:${info.email}`}>{info.email}</a></dd></div>
            </dl>
          </div>
          <div>
            <h2>대학원생·학부연구생 안내</h2>
            <p className="cp-note">
              연구실에서 다루는 주제가 궁금하거나, 대학원 진학과 학부연구생 활동에 관심이 있다면
              편하게 연락해 주세요. 관심 있는 연구 주제나 궁금한 점을 간단히 적어주시면 됩니다.
              간단한 자기소개나 이력서(CV)를 함께 보내주셔도 좋습니다.
            </p>
            <div className="cp-resources">
              <a href="index.html#research-areas">연구분야 살펴보기 →</a>
              <a href="https://admission.seoultech.ac.kr/cms/FR_CON/index.do?MENU_ID=890" target="_blank" rel="noopener noreferrer">대학원 입학 안내 ↗</a>
            </div>
            <p className="cp-admission">대학원 입학 일정과 전형은 학교의 공식 모집요강을 확인해 주세요.</p>
          </div>
        </div>
      </section>

      <section className="im-section" data-screen-label="Research Support">
        <div className="cp-support">
          <h2>연구 지원 및 환경</h2>
          <div className="cp-support-grid">
            {support.map(item => (
              <article className="cp-support-item" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>

      </section>
    </div>
  );
}

window.ContactPage = ContactPage;
