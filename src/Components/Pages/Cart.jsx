import React, { use, useEffect, useState } from 'react'
import '../../assets/Styles/Cart.css'

const Cart = () => {
  let [data, setData] = useState([])
  let [count,setCount] = useState(1)

  let fetchapi = async () => {
    let rawdata = await fetch('http://localhost:4000/cartitem')
    let apidata = await rawdata.json()
    setData(apidata)
    console.log(apidata);

  }

  useEffect(() => { fetchapi() }, [])

  let handleincrement = () =>{
    setCount(count++)
  }
  let handledecrement = () =>{
    if(count>=1){
      setCount(count--)
    }
    
  }   

  return (
    <div>
      <h1>Cart Items</h1>
      <div className="cart">

        {data.map((ele, index) => {
          let { id, name, image, category, price, color, gender, rating } = ele
          return (
            <>
              <div className="box">
                <div className="image">
                  <img src={image} alt="" />
                </div>
                <div className="details">
                  <div className="pt1">
                    <h2>{name}</h2>
                    <h4><span>M.R.P</span> {price}rs</h4>
                    <p>Inclusive of all Taxes</p>
                  </div>

                  <div className="pt2">
                    <button>Move To Wishlist</button>
                    <button>delete</button>

                  </div>

                </div>
                <div className="count">
                  <div className="box">
                    <div className="sub" onClick={handledecrement}><button>-</button></div>
                    <div className="num">{count}</div>
                    <div className="add" onClick={handleincrement}><button>+</button></div>
                  </div>

                </div>
              </div>
            </>
          )
        })}
      </div>
    </div>
  )
}

export default Cart
