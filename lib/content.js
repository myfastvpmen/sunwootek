// Site copy for the English (/, default) and Korean (/ko) home pages.
// Facts used here come from the company's own material (previous website and
// the provided one-page draft). Do not add customers, partners or figures
// that have not been confirmed.

export const EMAIL = 'leejungwoo@sunwootek.com';

const OFFICES = {
  krKo: '경기도 고양시 일산동구 경의로 25-37 201동 937호',
  krEn: 'Unit 937, Bldg. 201, 25-37 Gyeongui-ro, Ilsandong-gu, Goyang-si, Gyeonggi-do, Republic of Korea',
  hk: '5/F, Greatmany Center, 111 Queen’s Road, Wan Chai, Hong Kong',
  cn: 'Room 1216, No. 500, XiangYangNan Road, Xuhui District, Shanghai',
};

export const content = {
  ko: {
    lang: 'ko',
    title: 'SUNWOO TEK | 항공산업 컨설팅',
    description:
      '해외 항공 공급사의 한국 시장 진출과 한국 항공사·MRO의 부품 조달을 연결하는 선우테크. 항공기 엔진, 부품, 착륙장치·타이어, MRO 지원.',
    nav: [
      { href: '#expertise', label: '사업영역' },
      { href: '#partners', label: '협력 대상' },
      { href: '#about', label: '회사소개' },
      { href: '#approach', label: '협력 절차' },
    ],
    switchLang: { href: '/', label: 'EN', lang: 'en' },
    contactButton: '사업 문의',
    hero: {
      title: ['한국 항공산업과', '세계를 잇습니다.'],
      text: [
        '항공기 엔진부터 부품 조달과 MRO까지,',
        '한국 항공사와 글로벌 공급사의 협력을 지원합니다.',
      ],
      cta: '사업영역 살펴보기',
      secondary: '견적·협력 문의',
      facts: [
        { value: 'Since 2000', label: '항공산업 비즈니스 지원' },
        { value: 'Korea · Hong Kong · Shanghai', label: '한국 본사, 아시아 거점 운영' },
        { value: 'B2B', label: '공급사 · 항공사 · MRO 대상' },
      ],
    },
    expertise: {
      title: '항공 전문 분야',
      lead: '기종과 부품번호(P/N)를 기준으로 공급 가능 여부, 납기, 기술 자료를 함께 검토합니다.',
      items: [
        {
          icon: 'engine', tag: 'ENGINES', title: '항공기 엔진',
          text: '엔진 정비 수요와 공급사의 지원 역량을 검토하고 협의를 조율합니다.',
          scope: ['엔진 부품 및 정비 지원 수요 확인', '공급사 지원 범위·조건 검토', '기술 질의 및 회신 조율'],
        },
        {
          icon: 'plane', tag: 'COMPONENTS', title: '항공기 부품',
          text: '기종과 부품번호를 기준으로 구매 요건과 공급 조건을 확인합니다.',
          scope: ['P/N·호환 부품 확인', '견적(RFQ)·리드타임 조율', '인증 서류·추적성 자료 확인'],
        },
        {
          icon: 'gear', tag: 'LANDING SYSTEMS', title: '착륙장치·타이어',
          text: '착륙장치와 항공기 타이어의 적용 기종, 납기 및 정비 조건을 검토합니다.',
          scope: ['기종별 적용 사양 확인', '휠·브레이크·타이어 공급 조건 검토', '정비·교환 일정 조율'],
        },
        {
          icon: 'wrench', tag: 'AFTERMARKET', title: 'MRO 지원',
          text: '항공사의 수리 요구사항을 정비업체와 공유하고 견적 및 일정을 조율합니다.',
          scope: ['수리 범위·요구사항 정리', '정비업체 견적·TAT 조율', '진행 현황 및 후속 커뮤니케이션'],
        },
      ],
    },
    partners: {
      title: '양쪽 모두를 위한 파트너',
      lead: '선우테크는 해외 공급사와 국내 고객 사이에서 같은 정보를 양쪽의 언어와 기준으로 정리합니다.',
      groups: [
        {
          tag: 'FOR SUPPLIERS',
          title: '해외 항공 공급사',
          text: '한국 시장 진출과 현지 영업을 지원합니다.',
          points: ['국내 항공사·MRO 구매 및 정비 조직 소개', '제안서·기술 자료의 현지 검토 포인트 안내', '현지 미팅, 질의응답 및 후속 조율'],
        },
        {
          tag: 'FOR AIRLINES & MRO',
          title: '국내 항공사·MRO',
          text: '필요한 부품과 정비 지원을 해외에서 찾습니다.',
          points: ['요구 품목에 맞는 해외 공급사 탐색', '상업 조건과 기술 자료를 함께 비교', '견적·납기·서류 확인까지 한 창구로 진행'],
        },
      ],
    },
    about: {
      title: ['항공 현장을 이해하는', '한국 시장 파트너'],
      text: '선우테크는 한국 항공사의 조달·정비 조직과 해외 항공 공급사 사이에서 실무 협의를 지원합니다. 항공사 근무 경험을 바탕으로 구매팀이 확인하는 상업 조건과 정비팀이 요구하는 기술 자료를 함께 검토합니다.',
      points: ['2000년부터 기업의 산업 변화 대응을 지원', '한국 본사를 중심으로 홍콩·상하이 거점과 협업', '구매·정비 양측 관점의 검토'],
    },
    approach: {
      title: '협력 절차',
      steps: [
        { title: '요구사항 확인', text: '대상 기종, 부품번호, 도입 일정 등 검토에 필요한 정보를 정리합니다.' },
        { title: '공급 조건 검토', text: '공급 범위, 기술 자료, 납기와 상업 조건을 양측 실무자와 확인합니다.' },
        { title: '협의 및 후속 지원', text: '질의와 회신을 조율하고 다음 단계의 담당자와 일정을 명확히 합니다.' },
      ],
    },
    contact: {
      title: '사업 협력을 논의하세요.',
      text: '관심 기종이나 품목, 협의 내용을 이메일로 보내주세요.',
      checklistTitle: '견적 문의 시 함께 보내주시면 빠르게 검토할 수 있습니다',
      checklist: ['기종 및 부품번호(P/N)', '수량과 필요 일자', '요구 인증 서류 (예: FAA 8130-3, EASA Form 1)', '부품 상태 조건 (신품·오버홀·수리 등)'],
      mailSubject: '[SUNWOO TEK] 사업 문의',
      footerAddress: OFFICES.krKo,
      offices: [
        { label: '한국 본사', address: OFFICES.krKo, primary: true },
        { label: '홍콩 사무소', address: OFFICES.hk },
        { label: '상하이 사무소', address: OFFICES.cn },
      ],
    },
  },

  en: {
    lang: 'en',
    title: 'SUNWOO TEK | Aviation Consulting',
    description:
      'SUNWOO TEK connects global aerospace suppliers with Korean airlines and MRO providers: aircraft engines, components, landing gear & tires, and MRO support.',
    nav: [
      { href: '#expertise', label: 'Expertise' },
      { href: '#partners', label: 'Who we serve' },
      { href: '#about', label: 'About' },
      { href: '#approach', label: 'Approach' },
    ],
    switchLang: { href: '/ko', label: '한국어', lang: 'ko' },
    contactButton: 'Contact',
    hero: {
      title: ['Connecting Korea', 'to global aviation.'],
      text: [
        'From engine support to component sourcing and MRO,',
        'we represent global suppliers in the Korean airline market.',
      ],
      cta: 'Explore our expertise',
      secondary: 'Request a quote',
      facts: [
        { value: 'Since 2000', label: 'Supporting the aviation business' },
        { value: 'Korea · Hong Kong · Shanghai', label: 'Korea headquarters, offices across Asia' },
        { value: 'B2B', label: 'Suppliers · Airlines · MRO' },
      ],
    },
    expertise: {
      title: 'Our areas of expertise',
      lead: 'We review availability, lead time and technical documentation by aircraft type and part number.',
      items: [
        {
          icon: 'engine', tag: 'ENGINES', title: 'Aircraft engines',
          text: 'We match airline engine maintenance requirements with supplier capabilities.',
          scope: ['Engine parts and support requirements', 'Supplier scope and terms review', 'Technical query coordination'],
        },
        {
          icon: 'plane', tag: 'COMPONENTS', title: 'Aircraft components',
          text: 'We review sourcing requirements by aircraft type and part number.',
          scope: ['P/N and interchangeability checks', 'RFQ and lead-time coordination', 'Certification and traceability documents'],
        },
        {
          icon: 'gear', tag: 'LANDING SYSTEMS', title: 'Landing gear & tires',
          text: 'We coordinate applicability, lead times and maintenance requirements.',
          scope: ['Applicability by aircraft type', 'Wheel, brake and tire supply terms', 'Maintenance and exchange scheduling'],
        },
        {
          icon: 'wrench', tag: 'AFTERMARKET', title: 'MRO support',
          text: 'We coordinate repair requirements, quotations and turnaround times with MRO providers.',
          scope: ['Repair scope and requirements', 'Quotation and TAT coordination', 'Status updates and follow-up'],
        },
      ],
    },
    partners: {
      title: 'A partner to both sides',
      lead: 'We present the same information in the language and standards each side works with.',
      groups: [
        {
          tag: 'FOR SUPPLIERS',
          title: 'Global aerospace suppliers',
          text: 'Enter the Korean market with local commercial representation.',
          points: ['Introductions to airline and MRO procurement and engineering teams', 'Local review of proposals and technical documentation', 'On-site meetings, Q&A and follow-up'],
        },
        {
          tag: 'FOR AIRLINES & MRO',
          title: 'Korean airlines & MRO providers',
          text: 'Find the parts and repair support you need overseas.',
          points: ['Sourcing suppliers for the required items', 'Comparing commercial terms alongside technical data', 'One point of contact from quotation to documents'],
        },
      ],
    },
    about: {
      title: ['Your partner in the', 'Korean airline market'],
      text: 'SUNWOO TEK represents aerospace suppliers in Korea. Drawing on airline experience, our team works with procurement and maintenance departments to align commercial terms with the technical information needed to evaluate an offer.',
      points: ['Helping companies respond to industry transitions since 2000', 'Headquartered in Korea, working with our Hong Kong and Shanghai offices', 'Reviews from both procurement and maintenance perspectives'],
    },
    approach: {
      title: 'Our approach',
      steps: [
        { title: 'Define the requirement', text: 'We establish the aircraft type, part number, timing and scope of the opportunity.' },
        { title: 'Review the offer', text: 'We review scope, technical documentation, delivery and commercial terms with both teams.' },
        { title: 'Coordinate follow-up', text: 'We coordinate open questions, responsibilities and next steps with procurement and engineering teams.' },
      ],
    },
    contact: {
      title: 'Discuss a supplier opportunity.',
      text: 'Email us with the aircraft type, product or opportunity you would like to discuss.',
      checklistTitle: 'To speed up a quotation, please include',
      checklist: ['Aircraft type and part number (P/N)', 'Quantity and required date', 'Required certification (e.g. FAA 8130-3, EASA Form 1)', 'Condition (new, overhauled, repaired, etc.)'],
      mailSubject: '[SUNWOO TEK] Business inquiry',
      footerAddress: OFFICES.krEn,
      offices: [
        { label: 'Korea Headquarters', address: OFFICES.krEn, primary: true },
        { label: 'Hong Kong Office', address: OFFICES.hk },
        { label: 'Shanghai Office', address: OFFICES.cn },
      ],
    },
  },
};

const OG_IMAGE = {
  url: '/images/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'SUNWOO TEK — Aviation consulting connecting Korea to global aviation',
};

export function pageMetadata(lang) {
  const c = content[lang];
  return {
    title: { absolute: c.title },
    description: c.description,
    alternates: {
      canonical: lang === 'ko' ? '/ko/' : '/',
      languages: { en: '/', ko: '/ko/', 'x-default': '/' },
    },
    openGraph: {
      title: c.title,
      description: c.description,
      url: lang === 'ko' ? '/ko/' : '/',
      locale: lang === 'ko' ? 'ko_KR' : 'en_US',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: c.title,
      description: c.description,
      images: [OG_IMAGE.url],
    },
  };
}
