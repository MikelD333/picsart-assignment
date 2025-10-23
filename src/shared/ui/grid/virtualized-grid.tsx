import { useRef } from 'react'
import { GridWrap, GridContent, GridSearchWrap } from './components'
import { useVirtualizedContent } from './hooks/useVirtualizedContent'
import { Search } from '../search'

type Props<T> = {
  search: string
  onChangeSearch: (value: string) => void
  items: T[]
  total: number
  renderItem: (item: T) => React.ReactNode
  onReachEnd: () => Promise<void>
  loading: boolean
}

export function VirtualizedFixedGrid<T>({
  items,
  search,
  total,
  loading,
  renderItem,
  onChangeSearch,
  onReachEnd,
}: Props<T>) {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)

  const { content, totalContentHeight } = useVirtualizedContent({
    wrapRef,
    contentRef,
    items,
    renderItem,
    onReachEnd,
    total
  })

  return (
    <GridWrap ref={wrapRef}>
      <GridContent ref={contentRef} height={totalContentHeight}>
        {content}

        <GridSearchWrap>
          <Search value={search} onChange={onChangeSearch} />
        </GridSearchWrap>
      </GridContent>

      {loading && <>...Loading...</>}
    </GridWrap>
  )
}
