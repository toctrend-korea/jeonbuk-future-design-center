'use client';

import BriefEditorForm from '@/components/admin/BriefEditorForm';

export default function EditBriefPage({ params }) {
  const { id } = params;
  return <BriefEditorForm briefId={id} isNew={false} />;
}
