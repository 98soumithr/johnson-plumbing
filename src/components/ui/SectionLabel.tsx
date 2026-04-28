export function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="h-1 w-12 bg-copper-500" />
      <span className="text-sm font-semibold tracking-widest text-copper-500 uppercase">
        {text}
      </span>
    </div>
  )
}
