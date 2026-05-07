import React, { useEffect, useState } from 'react'
import '../assets/Styles/Cards.css'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';




const Cards = (props) => {
    let pro = props.props
    let [products, setProducts] = useState([])
    let { id, name, price, category, image } = pro


    let fetchapi = async () => {
        let resp = await fetch('http://localhost:4000/products')
        let apidata = await resp.json()
        setProducts(apidata)
    }
    useEffect(() => {
        fetchapi()
    }, [])

    let addtocart = (id) => {
        let cartdata = products.filter((elem) => {
            return elem.id === id
        })
        console.log(...cartdata);


        let bool = window.confirm('do u want to add')
        if (bool) {
            fetch('http://localhost:4000/cartitem', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(...cartdata)
            })
            alert("item added")
        } else {
            alert('item not added')
        }
    }
    return (
        <>
            <div className="container">
                <div className="box">
                    <div className="image">
                        <img src={image} alt="" />
                    </div>
                    <div className="details">
                        <div className="part1">
                            <div className="det"><h4>{name}</h4></div>
                            <div className="price"><h4>{price}rs</h4></div>

                        </div>
                        <div className="part2">
                            <div className="pt1"><h4>{category}</h4></div>


                        </div>
                        <div className="part3">
                            <button onClick={() => addtocart(id)}><h4>Add to cart 🛒</h4></button>

                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Cards
