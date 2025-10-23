import styled from 'styled-components'

export const SearchIcon = styled.img`
  position: absolute;
  top: 10px;
  right: 9px;
  cursor: pointer;
  height: 20px;
  align-self: flex-end;
  justify-self: flex-end;
`

export const SearchInput = styled.input<{ $open: boolean }>`
  margin-top: 3px;
  padding: 5px 5px;
  outline: none;
  border: none;
  background: transparent;
  border-bottom: 1px solid rgba(0, 0, 0, 0.4);
  height: 20px;
  width: 0px;
  opacity: 0;
  transition: 
    width 0.25s ease,
    opacity 0.25s ease;

  ${({ $open }) =>
    $open &&
    `
      width: 210px;
      opacity: 1;
    `}

`

export const SearchWrap = styled.div<{ $open: boolean }>`
  padding-left: 10px;
  position: relative;
  height: 40px;
  display: flex;
  align-items: center;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.7);

  width: ${({ $open }) => ($open ? '260px' : '40px')};
  transition: width 0.3s ease;
  overflow: hidden;
`