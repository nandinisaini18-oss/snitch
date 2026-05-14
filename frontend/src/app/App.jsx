import { useState } from 'react'
import { useEffect } from 'react'
import "./App.css"
import { routes } from './app.routes'
import { RouterProvider } from 'react-router'
import { useSelector } from 'react-redux'
import { useAuth } from '../features/auth/hooks/useAuth'

function App() {
  const {handleGetMe} = useAuth()
  const user = useSelector(state => state.auth.user)

  useEffect(() => {
    handleGetMe()
  } , [])

  return (
    <RouterProvider router={routes}/>
  )
}

export default App
