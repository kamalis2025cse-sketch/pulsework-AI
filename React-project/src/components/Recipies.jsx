
import React, { useEffect, useState } from 'react'

function Recipies() {
    let [food, setFood] = useState([]);

    useEffect(() => {
        fetch("https://dummyjson.com/recipes")
            .then((data) => {
                return data.json();
            })
            .then((res) => {
                console.log(res.recipes);
                setFood(res.recipes);
            })
            .catch((err) => {
                console.log(err);
            })
    }, [])

    return (
        <>
            <h1>Recipies</h1>
            <div className="conta">
                {
                    food.map((ele, ind, arr) => {
                        return (
                            <div className="food-box" key={ele.id}>
                                <h2>{ele.name}</h2>
                                <img src={ele.image} alt={ele.name} />
                                <h2>Rating: {ele.rating}</h2>
                                <h2>MealType: {ele.mealType}</h2>
                                <h2>PreparationTime: {ele.prepTimeMinutes}</h2>
                                <h2>Servings: {ele.servings}</h2>
                                <h2>Cuisine: {ele.cuisine}</h2>
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}

export default Recipies;
