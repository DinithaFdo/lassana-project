import { StudentTableRow } from './StudentTableRow'

export function StudentTable({
  students,
  onEdit,
  onDelete,
  updatingClientId,
  deletingClientIds,
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="min-w-full divide-y divide-slate-200 text-left">
        <thead className="bg-slate-50">
          <tr>
            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold tracking-wider text-slate-600 uppercase"
            >
              Photo
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold tracking-wider text-slate-600 uppercase"
            >
              Name
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold tracking-wider text-slate-600 uppercase"
            >
              Gender
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold tracking-wider text-slate-600 uppercase"
            >
              Email
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold tracking-wider text-slate-600 uppercase"
            >
              University
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-right text-xs font-semibold tracking-wider text-slate-600 uppercase"
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white">
          {students.map((student) => (
            <StudentTableRow
              key={student.clientId}
              student={student}
              onEdit={onEdit}
              onDelete={onDelete}
              isUpdating={updatingClientId === student.clientId}
              isDeleting={deletingClientIds.has(student.clientId)}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
