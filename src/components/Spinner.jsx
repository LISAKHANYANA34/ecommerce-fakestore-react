export default function Spinner() {
  return (
    <div className="py-16 text-center">
      <div className="animate-spin inline-block w-8 h-8 border-4 border-current border-t-transparent rounded-full" role="status" aria-label="loading" />
    </div>
  )
}
