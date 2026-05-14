import { LoaderCircle } from 'lucide-react'

type LoaderProps = {
  label?: string
}

export function Loader({ label = 'Loading...' }: LoaderProps) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 shadow-sm">
      <LoaderCircle className="h-4 w-4 animate-spin text-slate-950" />
      {label}
    </div>
  )
}
