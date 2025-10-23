import { Suspense, type FC } from 'react'
import { Outlet } from 'react-router-dom'

export const PageLayout: FC = () => {
  return (
    <Suspense fallback={'...Loading...'}>
      <Outlet />
    </Suspense>
  )
}
