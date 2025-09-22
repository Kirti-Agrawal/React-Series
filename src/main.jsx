import  React  from 'react'
import  ReactDom  from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store/store.js'
import {  RouterProvider, createBrowserRouter} from 'react-router-dom'
import Home from './pages/Home.jsx'
// import Login from './pages/Login.jsx'
// import Signup from './pages/Signup.jsx'
import EditPost from './pages/EditPost.jsx'
import AllPosts from './pages/AllPosts.jsx'
import AddPost from './pages/AddPost.jsx'
import Post from './pages/Post.jsx'
import {AuthProtection, Login, Signup} from './components/index.js'   // Import 

const router = createBrowserRouter(
  [
    {
      path: '/', element : <App />, children : [
        {
          path : '/', element : <Home />
        },
        {
          path : '/login',  element : (<AuthProtection authentication={false}>
            <Login />
          </AuthProtection>)
        },
        {
          path : '/signup' , element : (<AuthProtection authentication= {false}>
            <Signup />
          </AuthProtection>)
        },
        {
          path : '/all-posts' , element : (<AuthProtection>
            {" "}
            <AllPosts />
          </AuthProtection> )
        },
           {
          path : '/add-post' , element : (<AuthProtection>
            {" "}
            <AddPost />
          </AuthProtection>)
        },
           {
          path : '/edit-post/:slug' , element : (<AuthProtection>
            {" "}
            <EditPost />
          </AuthProtection>)
        },
        {
          path : "/post/:slug",
          element : <Post />
        }
      ]
    }
  ]
);

ReactDom.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>,
)
