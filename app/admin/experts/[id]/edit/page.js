'use client';

import ExpertEditorForm from '@/components/admin/ExpertEditorForm';

export default function EditExpertPage({ params }) {
  const { id } = params;
  return <ExpertEditorForm expertIdx={id} isNew={false} />;
}
