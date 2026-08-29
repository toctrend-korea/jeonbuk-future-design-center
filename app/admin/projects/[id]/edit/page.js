'use client';

import ProjectEditorForm from '@/components/admin/ProjectEditorForm';

export default function EditProjectPage({ params }) {
  const { id } = params;
  return <ProjectEditorForm projectId={id} isNew={false} />;
}
