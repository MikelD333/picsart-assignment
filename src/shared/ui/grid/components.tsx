import styled from "styled-components"

export const GridWrap = styled.div`
  width: 100%;
  height: 100vh;
  overflow: auto;
  position: relative;
`

export const GridContent = styled.div<{ height?: number }>`
  position: relative;
  margin: 0 auto;
  width: 310px;
  height: ${(props) => props.height ? `${props.height}px` : '100vh'};

  @media screen and (min-width: 768px) {
    width: 612px;
  }
  
  @media screen and (min-width: 1024px) {
    width: 918px;
  }

  @media screen and (min-width: 1440px) {
    width: 1225px;
  }
`

export const GridSearchWrap = styled.div`
  position: sticky;
  width: 40px;
  margin-left: 20px;
  top: 10px;
`
