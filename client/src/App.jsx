import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Layout from './pages/Layout'
import Dashboard from './pages/Dashboard'
import WriteArticle from './pages/WriteArticle'
import BlogTitle from './pages/BlogTitle'
import GenerateImages from './pages/GenerateImages'
import RemoveBackground from './pages/RemoveBackground'
import Removeobject from './pages/Removeobject'
import ReviewResume from './pages/ReviewResume'
import Community from './pages/Community'
import { useEffect } from 'react'
import { useAuth } from '@clerk/clerk-react'
import {Toaster} from 'react-hot-toast'

const App = () => {

  return (
    <div>
      <Toaster/>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/ai' element={<Layout />}>
        <Route index element={<Dashboard/>}/>
        <Route path='Write-article' element={<WriteArticle/>}/>
        <Route path='blog-titles' element={<BlogTitle/>}/>
        <Route path='generate-images' element={<GenerateImages/>}/>
        <Route path='remove-background' element={<RemoveBackground/>}/>
        <Route path='remove-object' element={<Removeobject/>}/>
        <Route path='review-resume' element={<ReviewResume/>}/>
        <Route path='community' element={<Community/>}/>



        </Route>
      </Routes>

    </div>
  )
}

export default App