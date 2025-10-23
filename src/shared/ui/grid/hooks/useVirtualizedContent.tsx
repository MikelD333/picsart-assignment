import { useMemo, type ReactNode, type RefObject } from 'react'
import { GAP, ITEM_WIDTH } from '../constants'
import { useVirtualizedScroll } from './useVirtualizedScroll'
import { useVirtualizedResize } from './useVirtualizedResize'

type TUseVirtualizedContentProps<T> = {
  wrapRef: RefObject<HTMLDivElement | null>
  contentRef: RefObject<HTMLDivElement | null>
  items: T[]
  total: number
  onReachEnd: () => Promise<void>
  renderItem: (item: T) => React.ReactNode
}

export function useVirtualizedContent<T>({
  wrapRef,
  contentRef,
  items,
  total,
  renderItem,
  onReachEnd
}: TUseVirtualizedContentProps<T>) {
  const { viewportRowsCount, itemRowCount } = useVirtualizedResize({ wrapRef, contentRef })

  const { scrollTop } = useVirtualizedScroll({
    wrapRef,
    viewportRowsCount,
    itemRowCount,
    onReachEnd,
    totalItems: items.length,
    totalAvailable: total,
  })

  const content = useMemo(() => {
    const res: ReactNode[] = []
    const skippedRows = Math.floor(scrollTop / (ITEM_WIDTH + GAP))

    if (!items[itemRowCount * skippedRows]) return res

    for (let i = itemRowCount * skippedRows; i < viewportRowsCount * (itemRowCount + skippedRows); i++) {
      if (i > items.length - 1) return res

      const itemY = Math.floor(i / itemRowCount) * (ITEM_WIDTH + GAP)
      const itemX = (i % itemRowCount) * (ITEM_WIDTH + GAP)

      res.push(
        <div
          key={i}
          style={{
            position: 'absolute',
            transform: `translate3d(${itemX}px, ${itemY}px, 0)`,
            willChange: 'transform',
            zIndex: '0',
          }}
        >
          {renderItem(items[i])}
        </div>
      )
    }

    return res
  }, [viewportRowsCount, itemRowCount, scrollTop, items, renderItem])

  const totalRows = useMemo(
    () => Math.ceil(items.length / itemRowCount),
    [items.length, itemRowCount]
  )
  
  const totalContentHeight = useMemo(
    () => totalRows * (ITEM_WIDTH + GAP),
    [totalRows]
  )  

  return { content, totalContentHeight }
}
