import { createRoot } from "react-dom/client";
import { createBrowserRouter, createRoutesFromElements, RouterProvider, Route } from "react-router";
import App from "./App"
import Home from "./components/Pages/Home";
import CountryDetails from "./components/Pages/CountryDetails"

const Root = createRoot(document.getElementById('root'))

const routes = createBrowserRouter(
    createRoutesFromElements(
        <Route path='/' element={<App />}>
            <Route path='' element={<Home />} />
            <Route path=':country' element={<CountryDetails />} />
        </Route>
    )
)

// const routes = createBrowserRouter([
//     {
//         path: '/',
//         element: <App />,
//         children: [
//             {
//                 path: '',
//                 element: <Home />
//             },
//             {
//                 path: '',
//                 element: <CountryDetails />
//             }
//         ]
//     }
// ])

Root.render(
    <RouterProvider router={routes} />
)