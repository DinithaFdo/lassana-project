import { Modal } from '../../../components/common/Modal'
import { StudentForm } from './StudentForm'

export function StudentFormModal({
  isOpen,
  mode,
  initialStudent,
  isSubmitting,
  onSubmit,
  onClose,
}) {
  const title = mode === 'edit' ? 'Update Student' : 'Add Student'
  const formKey = isOpen
    ? `${mode}-${initialStudent?.clientId ?? 'new'}`
    : 'closed'

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      preventClose={isSubmitting}
    >
      {isOpen ? (
        <StudentForm
          key={formKey}
          mode={mode}
          initialStudent={initialStudent}
          isSubmitting={isSubmitting}
          onSubmit={onSubmit}
          onCancel={onClose}
        />
      ) : null}
    </Modal>
  )
}
