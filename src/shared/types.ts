type TSrcKeys = 
  | 'large'
  | 'large2x'
  | 'original'
  | 'medium'
  | 'small'
  | 'portrait'
  | 'landscape'
  | 'tiny'

export type TPhotoSrc = {
  [K in TSrcKeys]: string
}

export type TPhoto = {
  alt: string
  avg_color: string
  height: number
  id: number
  liked: boolean
  photographer: string
  photographer_id: string
  photographer_url: string
  src: TPhotoSrc
  url: string
  width: number
}