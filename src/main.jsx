import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './Components/Home/Home.jsx'
import Features from './Components/Features/Features.jsx'
import Categories from './Components/Categories/Categories.jsx'
import QuizDashboard from './Components/QuizDashboard/QuizDashboard.jsx'
import QuizPage from './Components/QuizPage/QuizPage.jsx'
import ResultPage from './Components/Results/ResultPage.jsx'

const router = createBrowserRouter([
  {
    path:"/",
    element:<Layout/>,
    children:[
      {
        index:true,
        // path:"Home",  // this will directly load the home screen not wait to click on the home tab
        element:<Home/>
      },
      {
        path:"Features",
        element:<Features/>
      },
      {
        path:"Categories",
        element:<Categories/>
      },
      {
        path:"quiz-dashboard",
        element:<QuizDashboard/>,
      },
    ]
  },
  {
    path:"quiz/:TopicKey",
    element:<QuizPage/>
  },
  {
    path:"quiz/:TopicKey/result-page",
    element:<ResultPage/>
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router}/>
  </StrictMode>,
)
