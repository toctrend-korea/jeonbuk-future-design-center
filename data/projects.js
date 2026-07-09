export const statusStyles = {
  진행중: { bg: 'bg-green-50', text: 'text-green-600', bar: 'bg-green', dot: 'bg-green' },
  기획중: { bg: 'bg-blue-50', text: 'text-primary', bar: 'bg-primary', dot: 'bg-primary' },
  설계중: { bg: 'bg-cyan-50', text: 'text-cyan', bar: 'bg-cyan', dot: 'bg-cyan' },
  협의중: { bg: 'bg-indigo-50', text: 'text-accent', bar: 'bg-accent', dot: 'bg-accent' },
};

export const projects = [
  {
    id: 'P001',
    title: '자임추모공원 정상화 프로젝트',
    status: '진행중',
    progress: 45,
    theme: 'from-[#1F3A63] to-[#0A1F44]',
    image: '/imgs/자임추모공원.jpg',
    summary:
      '오랜 기간 방치된 자임추모공원 유휴부지를 지역 문화·추모 공간으로 정상화하는 프로젝트입니다.',
    overview:
      '자임추모공원 부지의 소유·법률 관계를 정리하고, 지역 주민을 위한 추모·문화 복합공간으로 재조성합니다. 1단계 법률 자문을 마치고 실시설계 준비 단계에 있습니다.',
    tags: ['도시재생', '공공자산', '법률자문'],
    documents: [
      { name: 'P001_사업계획서.pdf', date: '2026.07.10' },
      { name: 'P001_법률자문 결과보고.pdf', date: '2026.07.10' },
      { name: 'P001_전문가 자문의견서.pdf', date: '2026.07.05' },
    ],
    milestones: [
      { label: '부지 실태조사', date: '2026.03.10', done: true },
      { label: '법률관계 정리', date: '2026.05.20', done: true },
      { label: '법률자문 완료', date: '2026.07.10', done: true },
      { label: '실시설계 착수', date: '2026.08.01', done: false },
    ],
  },
  {
    id: 'P002',
    title: '왕궁생태아레나13 프로젝트',
    status: '기획중',
    progress: 30,
    theme: 'from-[#0d5f8f] to-[#103a6b]',
    image: '/imgs/왕궁생태아레나.jpg',
    summary: '왕궁면 일원의 생태자원을 활용한 복합 생태 아레나 조성을 기획하고 있습니다.',
    overview:
      '왕궁면 생태자원 조사를 바탕으로 체험·교육·관광이 결합된 복합 아레나 조성을 기획합니다. 현장답사와 전문가 자문 수집을 진행 중입니다.',
    tags: ['생태자원', '관광', '기획'],
    documents: [
      { name: 'P002_현장조사 보고서.pdf', date: '2026.07.02' },
      { name: 'P002_기획안 초안.pdf', date: '2026.06.20' },
    ],
    milestones: [
      { label: '생태자원 조사', date: '2026.04.15', done: true },
      { label: '기획안 초안', date: '2026.06.20', done: true },
      { label: '현장답사 및 자문수집', date: '2026.06.28', done: true },
      { label: '기본계획 수립', date: '2026.09.01', done: false },
    ],
  },
  {
    id: 'P003',
    title: '기업 STO 프로젝트',
    status: '설계중',
    progress: 20,
    theme: 'from-[#0d7d8f] to-[#0A1F44]',
    image: '/imgs/기업sto프로젝트.jpg',
    summary: '지역 우량기업의 유·무형 자산을 STO(토큰증권)로 유동화하는 금융모델을 설계합니다.',
    overview:
      '전북 소재 우량기업의 자산을 토큰증권(STO)으로 발행하여 자금을 조달하는 구조를 설계합니다. KB은행 등 금융기관과 STO 구조 검토 미팅을 진행했습니다.',
    tags: ['STO', '자산유동화', '금융'],
    documents: [
      { name: 'P003_STO 구조 검토안.pdf', date: '2026.07.15' },
      { name: 'P003_금융기관 미팅록.pdf', date: '2026.07.15' },
    ],
    milestones: [
      { label: '대상기업 발굴', date: '2026.05.01', done: true },
      { label: 'STO 구조 검토', date: '2026.07.15', done: true },
      { label: '법률·회계 검토', date: '2026.09.01', done: false },
      { label: '발행 설계 확정', date: '2026.11.01', done: false },
    ],
  },
  {
    id: 'P004',
    title: '노후산업단지 재생 프로젝트',
    status: '협의중',
    progress: 10,
    theme: 'from-[#4a4f8f] to-[#0A1F44]',
    summary: '노후 산업단지를 스마트 제조 클러스터로 전환하기 위한 이해관계자 협의를 진행합니다.',
    overview: '산업단지 입주기업 및 지자체와 재생 방향을 협의하고 있으며, 스마트 제조 인프라 도입을 검토합니다.',
    tags: ['산업단지', '스마트제조'],
    documents: [{ name: 'P004_협의 경과보고.pdf', date: '2026.06.25' }],
    milestones: [
      { label: '이해관계자 협의 개시', date: '2026.06.01', done: true },
      { label: '재생 방향 협의', date: '2026.06.25', done: true },
      { label: '기본구상 수립', date: '2026.10.01', done: false },
    ],
  },
  {
    id: 'P005',
    title: '청년창업 혁신타운 프로젝트',
    status: '기획중',
    progress: 12,
    theme: 'from-[#1565C0] to-[#0A1F44]',
    summary: '청년 창업 생태계 조성을 위한 복합 지원시설 조성을 기획합니다.',
    overview: '청년 창업가를 위한 공간·자금·멘토링을 통합 지원하는 혁신타운 조성 기획을 진행 중입니다.',
    tags: ['청년창업', '지역혁신'],
    documents: [{ name: 'P005_기획 개요.pdf', date: '2026.06.18' }],
    milestones: [
      { label: '수요조사', date: '2026.05.10', done: true },
      { label: '기획 개요 수립', date: '2026.06.18', done: true },
      { label: '입지 검토', date: '2026.09.15', done: false },
    ],
  },
  {
    id: 'P006',
    title: '새만금 자산주권 프로젝트',
    status: '진행중',
    progress: 40,
    theme: 'from-[#0A1F44] to-[#00AEEF]',
    image: '/imgs/새만금 자산주권프로젝트.jpg',
    summary: '새만금 개발 자산에 대한 지역 주권 확보와 자산순환 모델을 구축합니다.',
    overview:
      '새만금 재생에너지·산업용지 자산의 지역 환원 구조를 설계하고, PEPC 기반 자산순환 모델을 구축합니다. 새만금 전문가 간담회를 진행했습니다.',
    tags: ['새만금', 'PEPC', '자산순환'],
    documents: [
      { name: 'P006_자산순환 모델 설계안.pdf', date: '2026.07.05' },
      { name: 'P006_전문가 간담회 결과.pdf', date: '2026.07.05' },
    ],
    milestones: [
      { label: '자산 현황 분석', date: '2026.04.01', done: true },
      { label: '자산순환 모델 설계', date: '2026.06.10', done: true },
      { label: '전문가 간담회', date: '2026.07.05', done: true },
      { label: '실행계획 수립', date: '2026.09.01', done: false },
    ],
  },
  {
    id: 'P007',
    title: '새만금 농생명용지 프로젝트',
    status: '협의중',
    progress: 15,
    theme: 'from-[#22C55E] to-[#0A1F44]',
    image: '/imgs/새만금 농생명용지.jpg',
    summary: '새만금 농생명용지 개발과 첨단 농업 클러스터 조성을 협의합니다.',
    overview: '새만금 농생명용지에 첨단 스마트팜·농생명 산업 클러스터를 조성하기 위한 관계기관 협의를 진행 중입니다.',
    tags: ['새만금', '농생명', '스마트팜'],
    documents: [{ name: 'P007_협의 경과보고.pdf', date: '2026.06.20' }],
    milestones: [
      { label: '용지 현황 조사', date: '2026.04.20', done: true },
      { label: '관계기관 협의', date: '2026.06.20', done: true },
      { label: '기본계획 수립', date: '2026.10.15', done: false },
    ],
  },
  {
    id: 'P008',
    title: '도시재생혁신도시 프로젝트',
    status: '기획중',
    progress: 25,
    theme: 'from-[#6474BB] to-[#0A1F44]',
    image: '/imgs/도시재생혁신도시프로젝트.jpg',
    summary: '혁신도시 유휴부지 도시재생과 정주여건 개선을 기획합니다.',
    overview: '혁신도시 내 유휴부지를 활용한 정주여건 개선 및 복합 생활 인프라 조성을 기획하고 있습니다.',
    tags: ['도시재생', '혁신도시'],
    documents: [{ name: 'P008_기획안.pdf', date: '2026.06.30' }],
    milestones: [
      { label: '유휴부지 조사', date: '2026.05.05', done: true },
      { label: '기획안 수립', date: '2026.06.30', done: true },
      { label: '주민의견 수렴', date: '2026.09.10', done: false },
    ],
  },
];

export function getProjectById(id) {
  return projects.find((p) => p.id === id);}

