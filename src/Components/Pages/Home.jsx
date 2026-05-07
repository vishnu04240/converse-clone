import React, { useEffect, useState } from 'react'
import '../../assets/Styles/Home.css'

const Home = () => {

  let [data,setData] = useState([]) 

  let fetapi = async() =>{
    let res = await fetch('http://localhost:4000/products');
    let result = await res.json()
    setData(result)
  }

  useEffect(()=>{
    fetapi()
  },[])


  return (
    <>
    <div className="home">
      <div className="mainposter">
      </div>
      <div className="cat1">
        <h2>Shop By Style</h2>
        <div className="con">
          <div className="box1"></div>
          <div className="box2"></div>
          <div className="box3"></div>
          <div className="box4"></div>
        </div>
      </div>
      <div className="poster2">

      </div>
      <div className="poster3">

      </div>
      <div className="poster4">
        
      </div>
      <div className="poster5">
        
      </div>
    </div>
    </>
  )
}

export default Home
