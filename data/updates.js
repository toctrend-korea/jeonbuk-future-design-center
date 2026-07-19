export const updates = [
  { date: '2026.07.15', text: 'KB은행 STO 설계 (STO 구조 검토)', status: '완료' },
  { date: '2026.07.10', text: 'P001 법률자문 완료', status: '완료' },
  { date: '2026.07.05', text: 'P006 새만금 전문가 간담회', status: '진행중' },
  { date: '2026.06.28', text: 'P002 현장답사 및 자문수집', status: '예정' },
  { date: '2026.06.20', text: '프로젝트 브리핑 영상 업로드', status: '완료' },
];

export const updateStatusStyles = {
  완료: 'bg-green-50 text-green-600',
  진행중: 'bg-orange-50 text-orange-600',
  예정: 'bg-slate-100 text-slate-500',
};

export const briefings = [
  {
    id: 'V001',
    projectId: 'P001',
    title: 'P001 자임추모공원 브리핑',
    duration: '15분',
    date: '2026.07.15',
    theme: 'from-[#0A1F44] to-[#1F3A63]',
  },
  {
    id: 'V002',
    projectId: 'P002',
    title: 'P002 왕궁생태아레나13 브리핑',
    duration: '12분',
    date: '2026.07.08',
    theme: 'from-[#0d5f8f] to-[#0A1F44]',
  },
  {
    id: 'V003',
    projectId: 'P006',
    title: 'P006 새만금 자산주권 브리핑',
    duration: '15분',
    date: '2026.06.30',
    theme: 'from-[#0A1F44] to-[#00AEEF]',
  },
  {
    id: 'V004',
    projectId: 'P003',
    title: 'P003 기업 STO 브리핑',
    duration: '10분',
    date: '2026.06.22',
    theme: 'from-[#0d7d8f] to-[#0A1F44]',
  },
  {
    id: 'V005',
    projectId: 'P007',
    title: 'P007 새만금 농생명용지 브리핑',
    duration: '13분',
    date: '2026.06.15',
    theme: 'from-[#22C55E] to-[#0A1F44]',
  },
];

export const monthlyStatus = {
  month: '2026.07',
  overallProgress: 26,
  events: [
    { date: '2026.07.02', label: 'P002 현장답사' },
    { date: '2026.07.05', label: 'P006 전문가 간담회' },
    { date: '2026.07.10', label: 'P001 법률자문 완료' },
    { date: '2026.07.15', label: 'KB은행 STO 설계' },
  ],
};
