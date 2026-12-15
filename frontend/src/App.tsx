import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import './App.css'
import MainLayout from './layout/MainLayout.tsx';
import Home from './pages/Home.tsx';
import Inbox from './pages/Inbox.tsx';

function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<MainLayout />} >
        <Route index element={<Home />} />
        <Route path='/inbox' element={<Inbox />} />
        {/* <Route index element={<Home />} /> */}
      </Route>))

  return <RouterProvider router={router} />
}

export default App