// import React, { useEffect, useState } from 'react'
// import Header from './Header'

// function Product() {

//     let [Prod, setProd] = useState([]);

//     useEffect(() => {
//         fetch("https://dummyjson.com/products")
//             .then((data) => {
//                 return data.json();
//             })
//             .then((res) => {
//                 console.log(res.products);
//                 setProd(res.products);
//             })
//             .catch((err) => {
//                 console.log(err);
//             })
//     }, [])

//     return (
//         <>
//             <Header />
//             <h1>Products</h1>
//             <div className="cont">
//                 {
//                     Prod.map((ele,ind,arr) => {
//                         return (
//                             <>
//                             <div className="Product-box" key={ele.id}>

//                                 <h2>{ele.title}</h2>

//                                 <img src={ele.thumbnail} alt={ele.title} />

//                                 <h2>Price: {ele.price}</h2>

//                                 <h2>Brand: {ele.brand}</h2>

//                                 <h2>Rating: {ele.rating}</h2>

//                             </div>
//                             </>
//                         )
//                     })
//                 }
//             </div>
//         </>
//     )
// }

// export default Product;

import React, { useEffect, useState } from 'react'

function Product() {

    let [Prod, setProd] = useState([]);

    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then((data) => {
                return data.json();
            })
            .then((res) => {
                console.log(res.products);
                setProd(res.products);
            })
            .catch((err) => {
                console.log(err);
            })
    }, [])

    return (
        <>
            <h1>Products</h1>
            <div className="cont">
                {
                    Prod.map((ele, ind, arr) => {
                        return (
                            <>
                                <div className="Product-box" key={ele.id}>
                                    <h2>{ele.title}</h2>
                                    <img src={ele.thumbnail} alt={ele.title} />
                                    <h2>Price: {ele.price}</h2>
                                    <h2>Brand: {ele.brand}</h2>
                                    <h2>Rating: {ele.rating}</h2>
                                </div>
                            </>
                        )
                    })
                }
            </div>
        </>
    )
}

export default Product;
