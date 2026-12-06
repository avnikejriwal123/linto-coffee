import { useCallback, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryItem } from '../data/gallery'
import { useLockBody } from '../hooks/useLockBody'

interface Props {
  items: GalleryItem[]
  index: number
  onClose: () => void
  onIndex: (i: number) => void
}

export default function Lightbox({ items, index, onClose, onIndex }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const item = items[index]
  useLockBody(true)

  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex])
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex])

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    closeBtn.current?.focus()
    return () => opener?.focus()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'Tab' && root.current) {
        const f = root.current.querySelectorAll<HTMLElement>('button')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, prev, next])

  const iconBtn = 'flex h-12 w-12 items-center justify-center bg-soft/10 text-soft transition-colors hover:bg-soft hover:text-chestnut'

  return (
    <div ref={root} role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-50 flex flex-col bg-charcoal/95" onClick={onClose}>
      <div className="flex items-center justify-between p-4 text-soft" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm" aria-live="polite">{index + 1} / {items.length}</p>
        <button ref={closeBtn} type="button" onClick={onClose} className={iconBtn} aria-label="Close photo viewer"><X size={22} /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-16">
        <button type="button" onClick={(e) => { e.stopPropagation(); prev() }} className={`${iconBtn} absolute left-2 z-10 sm:left-4`} aria-label="Previous photo"><ChevronLeft size={24} /></button>
        <figure className="flex max-h-full max-w-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
          <img src={item.src} alt={item.alt} width={item.w} height={item.h} className="max-h-[70svh] w-auto max-w-full object-contain" />
          <figcaption className="mt-4 text-center text-sm text-sand">{item.caption}</figcaption>
        </figure>
        <button type="button" onClick={(e) => { e.stopPropagation(); next() }} className={`${iconBtn} absolute right-2 z-10 sm:right-4`} aria-label="Next photo"><ChevronRight size={24} /></button>
      </div>
      <div className="h-6" />
    </div>
  )
}
