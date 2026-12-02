
import React, { useEffect, useState } from 'react'

function Gallery() {
    let [Photo, setPhoto] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/photos?_limit=100")
            .then((data) => {
                return data.json();
            })
            .then((res) => {
                console.log(res);
                setPhoto(res);
            })
            .catch((err) => {
                console.log(err);
            })
    }, [])

    return (
        <>
            <h1>Gallery</h1>
            <div className="photos">
                {
                    Photo.map((ele, ind, arr) => {
                        return (
                            <div className="Pic" key={ele.id}>
                                <h2>{ele.title}</h2>
                                <img src={ele.thumbnailUrl} alt={ele.title} />
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}

export default Gallery;
