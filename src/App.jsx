import AccountSettings from "./components/AccountSettings";
import CreateAccount from "./components/CreateAccount";
import Home from "./components/Home"
import Login from "./components/Login";
import Layout from "./Layout"
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'

function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout />}>
        <Route path="" element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="createaccount" element={<CreateAccount />} />
        <Route path="accountsettings" element={<AccountSettings />} />
      </Route>
    )
  );

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
