import { useEffect, useRef } from 'react'

interface Options {
  enabled: boolean
  onIntersect: () => void
  rootMargin?: string
}

/** Observa um elemento sentinela e chama onIntersect quando ele entra na viewport. */
export function useInfiniteScroll<T extends Element>({ enabled, onIntersect, rootMargin = '600px' }: Options) {
  const ref = useRef<T | null>(null)
  const callbackRef = useRef(onIntersect)

  useEffect(() => {
    callbackRef.current = onIntersect
  }, [onIntersect])

  useEffect(() => {
    const element = ref.current
    if (!enabled || !element || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) callbackRef.current()
      },
      { rootMargin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [enabled, rootMargin])

  return ref
}
