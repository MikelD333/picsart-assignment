import { useCallback, type FC } from 'react'
import { useLoadGallery } from './hooks/useLoadGallery'
import { LinkOverlay, Photo, PhotoWrap, StyledLink } from './components'
import { VirtualizedFixedGrid } from '@/shared/ui/grid'
import type { TPhoto } from '@/shared/types'

export const GalleryPage: FC = () => {
  const { photos, loadMore, search, onChangeSearch, total, isLoading } = useLoadGallery()

  const renderItem = useCallback((item: TPhoto) => {
    const { id, src: { tiny } } = item

    return (
      <StyledLink key={id} to={`/view/${id}`}>
        {({ isPending }) => (
          <PhotoWrap>
            <Photo src={tiny} />
            
            {isPending && <LinkOverlay />}
          </PhotoWrap>
        )}
      </StyledLink>
    )
  }, [])

  return (
    <VirtualizedFixedGrid
      items={photos}
      renderItem={renderItem}
      onReachEnd={loadMore}
      search={search}
      onChangeSearch={onChangeSearch}
      total={total}
      loading={isLoading}
    />
  )
}
