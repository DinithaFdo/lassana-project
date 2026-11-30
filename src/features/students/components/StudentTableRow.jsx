import { Avatar } from '../../../components/common/Avatar'
import { Button } from '../../../components/common/Button'
import { formatGender, getFullName, getInitials } from '../utils/studentUtils'

export function StudentTableRow({
  student,
  onEdit,
  onDelete,
  isDeleting,
  isUpdating,
}) {
  const fullName = getFullName(student) || 'Unnamed Student'
  const initials = getInitials(student.firstName, student.lastName)
  const isRowBusy = isDeleting || isUpdating

  return (
    <tr className="hover:bg-slate-50">
      <td className="px-4 py-3 whitespace-nowrap">
        <Avatar
          src={student.image}
          alt={`${fullName} profile photo`}
          initials={initials}
        />
      </td>
      <td className="max-w-[200px] px-4 py-3 text-sm font-medium text-slate-900">
        <span className="block truncate" title={fullName}>
          {fullName}
        </span>
      </td>
      <td className="px-4 py-3 text-sm whitespace-nowrap text-slate-700">
        {formatGender(student.gender)}
      </td>
      <td className="max-w-[240px] px-4 py-3 text-sm text-slate-700">
        <span className="block truncate" title={student.email}>
          {student.email}
        </span>
      </td>
      <td className="max-w-[240px] px-4 py-3 text-sm text-slate-700">
        <span className="block truncate" title={student.university}>
          {student.university}
        </span>
      </td>
      <td className="px-4 py-3 text-right whitespace-nowrap">
        <div className="inline-flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            disabled={isRowBusy}
            onClick={() => onEdit(student)}
            aria-label={`Update ${fullName}`}
          >
            {isUpdating ? 'Saving...' : 'Update'}
          </Button>
          <Button
            variant="dangerOutline"
            size="sm"
            disabled={isRowBusy}
            onClick={() => onDelete(student)}
            aria-label={`Delete ${fullName}`}
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </td>
    </tr>
  )
}
