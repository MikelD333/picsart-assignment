import { useCallback, useState, type ChangeEvent, type FC } from 'react'
import { SearchIcon, SearchInput, SearchWrap } from './components'
import SearchIconSrc from '@/assets/search.svg'

type TSearchProps = {
  value: string
  onChange: (value: string) => void
}

export const Search: FC<TSearchProps> = ({ value, onChange }) => {
  const [open, setOpen] = useState<boolean>(false)

  const onChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value)
  }, [onChange])

  const onClickIconHandler = useCallback(() => {
    setOpen(!open)
  }, [open])

  return (
    <SearchWrap $open={open}>
      {open && <SearchInput $open={open} value={value} onChange={onChangeHandler} />}

      <SearchIcon src={SearchIconSrc} alt="search icon" onClick={onClickIconHandler} />
    </SearchWrap>
  )
}
