import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import './App.css'
import MainLayout from './layout/MainLayout.tsx';
import Home from './pages/Home.tsx';
import Inbox from './pages/Inbox.tsx';

// interface Thing {
//   address: string;
//   expiresInMinutes: number;
// }

function App() {
  // const [thing, setThing] = useState<Thing | null>(null);
  // useEffect(() => {
  //   async function getData() {
  //     try {
  //       const res = await fetch('/api/test', {
  //         method: 'POST',
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           prefix: 'test',
  //           ttlMinutes: 22
  //         })
  //       })
  //       const data = await res.json()

  //       setThing(data)
  //     } catch (error) {
  //       console.log(error)
  //     }
  //   }
  //   getData()
  // }, [])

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