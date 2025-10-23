import { NavLink } from 'react-router-dom'
import styled from 'styled-components'

export const PhotoWrap = styled.div`
  border: 1px solid gray;
  border-radius: 3px;
  width: 150px;
  height: 150px;
`

export const Photo = styled.img`
  width: 100%;
  height: 100%;
`

export const StyledLink = styled(NavLink)`
  position: relative;
  width: 150px;
  height: 150px;
`

export const LinkOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.5);
`
