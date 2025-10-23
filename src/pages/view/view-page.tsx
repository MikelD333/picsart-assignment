import { useMemo, type FC } from 'react'
import { NavLink, useLoaderData } from 'react-router-dom'
import { BackButton, PhotoDescription, Photographer, PhotoView, ViewWrap } from './components'
import type { TPhoto } from '@/shared/types'

export const ViewPage: FC = () => {
  const { src, alt: photoAlt, photographer, id } = useLoaderData<TPhoto>()

  const alt = useMemo(() => photoAlt ?? `photo ${id}`, [photoAlt, id])

  return (
    <ViewWrap>
      <NavLink to={'/'}>
        <BackButton>{'<-'} Back</BackButton>
      </NavLink>
      <PhotoView src={src.large} alt={alt}/>
      <PhotoDescription>{alt}</PhotoDescription>
      <Photographer>Ph: {photographer}</Photographer>
    </ViewWrap>
  )
}
