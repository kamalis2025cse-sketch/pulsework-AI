function Card(props){
    console.log(props)
    return(
        <>
        <div className="box">
         <h1>{props.name}</h1>
         <img src={props.image} alt="" />
         <h1>{props.price}</h1>
        </div>
        </>
    )
}
export default Card;