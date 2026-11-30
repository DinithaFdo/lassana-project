import { Toaster } from 'sonner'
import { StudentsPage } from './features/students/StudentsPage'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Toaster position="top-right" richColors closeButton />
      <StudentsPage />
    </div>
  )
}

export default App
