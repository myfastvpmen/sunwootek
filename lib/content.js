// Site copy for the Korean (/) and English (/en) home pages.

export const EMAIL = 'leejungwoo@sunwootek.com';
export const PHONE = '+86-185-1634-0330';

const OFFICES = {
  hk: '5/F, Greatmany Center, 111 Queen’s Road, Wan Chai, Hong Kong',
  cn: 'Room 1216, No. 500, XiangYangNan Road, Xuhui District, Shanghai',
};

export const content = {
  ko: {
    lang: 'ko',
    title: 'SUNWOO TEK | 항공산업 컨설팅',
    description:
      '한국 항공사와 글로벌 항공 공급사를 연결하는 선우테크의 부품 조달 및 MRO 컨설팅.',
    nav: [
      { href: '#about', label: '회사소개' },
      { href: '#expertise', label: '사업영역' },
      { href: '#approach', label: '협력 절차' },
    ],
    switchLang: { href: '/en', label: 'EN', lang: 'en' },
    contactButton: '사업 문의',
    hero: {
      title: ['한국 항공산업과', '세계를 잇습니다.'],
      text: [
        '항공기 엔진부터 부품 조달과 MRO까지,',
        '한국 항공사와 글로벌 공급사의 협력을 지원합니다.',
      ],
      cta: '사업영역 살펴보기',
    },
    expertise: {
      title: '항공 전문 분야',
      items: [
        { icon: 'engine', tag: 'ENGINES', title: '항공기 엔진', text: '엔진 정비 수요와 공급사의 지원 역량을 검토하고 협의를 조율합니다.' },
        { icon: 'plane', tag: 'COMPONENTS', title: '항공기 부품', text: '기종과 부품번호를 기준으로 구매 요건과 공급 조건을 확인합니다.' },
        { icon: 'gear', tag: 'LANDING SYSTEMS', title: '착륙장치·타이어', text: '착륙장치와 항공기 타이어의 적용 기종, 납기 및 정비 조건을 검토합니다.' },
        { icon: 'wrench', tag: 'AFTERMARKET', title: 'MRO 지원', text: '항공사의 수리 요구사항을 정비업체와 공유하고 견적 및 일정을 조율합니다.' },
      ],
    },
    about: {
      title: ['항공 현장을 이해하는', '한국 시장 파트너'],
      text: '선우테크는 한국 항공사의 조달·정비 조직과 해외 항공 공급사 사이에서 실무 협의를 지원합니다. 항공사 근무 경험을 바탕으로 구매팀이 확인하는 상업 조건과 정비팀이 요구하는 기술 자료를 함께 검토합니다.',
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
      offices: [
        { label: '홍콩', address: OFFICES.hk },
        { label: '상하이', address: OFFICES.cn },
        { label: '전화', address: PHONE },
      ],
    },
  },

  en: {
    lang: 'en',
    title: 'SUNWOO TEK | Aviation Consulting',
    description:
      'Commercial representation for aerospace suppliers serving Korean airlines.',
    nav: [
      { href: '#about', label: 'About' },
      { href: '#expertise', label: 'Expertise' },
      { href: '#approach', label: 'Our approach' },
    ],
    switchLang: { href: '/', label: '한국어', lang: 'ko' },
    contactButton: 'Contact',
    hero: {
      title: ['Connecting Korea', 'to global aviation.'],
      text: [
        'From engine support to component sourcing and MRO,',
        'we represent global suppliers in the Korean airline market.',
      ],
      cta: 'Explore our expertise',
    },
    expertise: {
      title: 'Our areas of expertise',
      items: [
        { icon: 'engine', tag: 'ENGINES', title: 'Aircraft engines', text: 'We match airline engine maintenance requirements with supplier capabilities.' },
        { icon: 'plane', tag: 'COMPONENTS', title: 'Aircraft components', text: 'We review sourcing requirements by aircraft type and part number.' },
        { icon: 'gear', tag: 'LANDING SYSTEMS', title: 'Landing gear & tires', text: 'We coordinate applicability, lead times and maintenance requirements.' },
        { icon: 'wrench', tag: 'AFTERMARKET', title: 'MRO support', text: 'We coordinate repair requirements, quotations and turnaround times with MRO providers.' },
      ],
    },
    about: {
      title: ['Your partner in the', 'Korean airline market'],
      text: 'SUNWOO TEK represents aerospace suppliers in Korea. Drawing on airline experience, our team works with procurement and maintenance departments to align commercial terms with the technical information needed to evaluate an offer.',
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
      offices: [
        { label: 'Hong Kong', address: OFFICES.hk },
        { label: 'Shanghai', address: OFFICES.cn },
        { label: 'Phone', address: PHONE },
      ],
    },
  },
};

export function pageMetadata(lang) {
  const c = content[lang];
  return {
    title: { absolute: c.title },
    description: c.description,
    alternates: {
      canonical: lang === 'ko' ? '/' : '/en',
      languages: { ko: '/', en: '/en' },
    },
  };
}
