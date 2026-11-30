import { Toaster } from 'sonner'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Toaster position="top-right" richColors closeButton />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-6 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Student Management System
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage student records, search, filter, and update entries.
          </p>
        </header>
      </main>
    </div>
  )
}

export default App
