import { useCallback, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { ITEM_WIDTH, GAP } from '../constants'

type TUseVirtualizedScrollProps = {
  wrapRef: RefObject<HTMLDivElement | null>
  viewportRowsCount: number
  itemRowCount: number
  onReachEnd: () => Promise<void>
  totalItems: number
  totalAvailable: number
}

export const useVirtualizedScroll = ({
  wrapRef,
  viewportRowsCount,
  itemRowCount,
  onReachEnd,
  totalItems,
  totalAvailable,
}: TUseVirtualizedScrollProps) => {
  const reachEndLockRef = useRef<boolean>(false)
  const rafRef = useRef<number>(0)

  const [scrollTop, setScrollTop] = useState(0)

  const onScrollWrap = useCallback(async (event: Event) => {
    const target = event.target as HTMLDivElement

    if (!target) return

    const currentScrollTop = target.scrollTop

    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0
        setScrollTop(currentScrollTop)
      })
    }

    if (totalItems >= totalAvailable) return

    const skippedRows = Math.floor(currentScrollTop / (ITEM_WIDTH + GAP))
    const lastItem = viewportRowsCount * (itemRowCount + skippedRows)

    if (lastItem >= totalItems - itemRowCount * 2 && !reachEndLockRef.current) {
      reachEndLockRef.current = true

      try {
        await onReachEnd()
      } finally {
        reachEndLockRef.current = false
      }
    }

  }, [itemRowCount, viewportRowsCount, onReachEnd, totalItems, totalAvailable])

  useLayoutEffect(() => {
    if (!wrapRef.current) return

    const wrap = wrapRef.current

    wrap.addEventListener(
      'scroll',
      onScrollWrap
    )

    return () => {
      wrap.removeEventListener('scroll', onScrollWrap)
    }
  }, [wrapRef, onScrollWrap])

  return { scrollTop }
}
