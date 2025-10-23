import { useEffect, useMemo, useState, type RefObject } from 'react'
import { ITEM_WIDTH, GAP, ROWS_MARGIN } from '../constants'

type TUseVirtualizedResizeProps = {
  wrapRef: RefObject<HTMLDivElement | null>
  contentRef: RefObject<HTMLDivElement | null>
}

export const useVirtualizedResize = ({
  wrapRef,
  contentRef,
}: TUseVirtualizedResizeProps) => {
  const [contentWidth, setContentWidth] = useState(0)
  const [wrapHeight, setWrapHeight] = useState(0)

  useEffect(() => {
    const wrap = wrapRef.current
    const content = contentRef.current
    if (!wrap || !content) return

    let raf = 0
    const measure = () => {
      raf = 0
      setContentWidth(content.clientWidth)
      setWrapHeight(wrap.clientHeight)
    }

    const scheduleMeasure = () => {
      if (raf) return
      raf = requestAnimationFrame(measure)
    }

    const ro = new ResizeObserver(scheduleMeasure)
    ro.observe(content)
    ro.observe(wrap)

    window.addEventListener('resize', scheduleMeasure, { passive: true })

    scheduleMeasure()

    return () => {
      ro.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [contentRef, wrapRef])

  const itemRowCount = useMemo(
    () => Math.max(Math.floor(contentWidth / (ITEM_WIDTH + GAP)), 1),
    [contentWidth]
  )

  const viewportRowsCount = useMemo(
    () => Math.floor(wrapHeight / (ITEM_WIDTH + GAP)) + ROWS_MARGIN,
    [wrapHeight]
  )

  return { itemRowCount, viewportRowsCount }
}
