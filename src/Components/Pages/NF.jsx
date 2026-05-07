import React, { useEffect, useState } from 'react'
import Cards from '../Cards'
import '../../assets/Styles/Men.css'
const Men = () => {

  let [data, setdata] = useState([])

  let fetchapi = async () => {
    let rawdata = await fetch('http://localhost:4000/products')
    let apidata = await rawdata.json()
    setdata(apidata)

  }
  useEffect(() => { fetchapi() }, [])

  return (
    <div>
      <div className="Aposter">
        <h1>All Converse Sneakers</h1>
      </div>
      <div className="men">
        {data.map((ele, index) => {
          return (
            <Cards key={index} props={ele} />
          )

        })}

      </div>



    </div>
  )
}

export default Men
