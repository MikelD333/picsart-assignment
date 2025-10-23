import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { PageLayout } from './shared/ui/layout'
import { lazy } from 'react'
import { viewLoader } from './shared/api'

const GalleryPage = lazy(async () => await import('./pages/gallery'))
const ViewPage = lazy(async () => await import('./pages/view'))

const router = createBrowserRouter([
  {
    element: <PageLayout />,
    children: [
      {
        index: true,
        element: <GalleryPage />,
      },
      {
        path: '/view/:id',
        element: <ViewPage />,
        loader: viewLoader,
      }
    ]
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App
