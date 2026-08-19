import React from 'react'
import Navbar from './Navbar'
import Videosection from './Videosection'
import Productsection from './Productsection'
import Footer from './Footer'

const Layout = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Videosection></Videosection>
      <Productsection></Productsection>
      <Footer></Footer>
    </div>
  )
}

export default Layout
