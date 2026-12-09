import { useContentStore } from '@/store/contentStore'

export function AnnouncementBar() {
  const text = useContentStore((s) => s.content?.settings.announcement)
  if (!text) return null
  return (
    <div className="bg-espresso px-3 py-2.5 text-center text-[10px] font-medium tracking-[0.16em] text-ivory/95 uppercase sm:text-[11px]">
      {text}
    </div>
  )
}
