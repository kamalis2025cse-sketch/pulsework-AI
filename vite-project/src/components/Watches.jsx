import Card from "./Card";

function Watches(){
    return(
        <>
        <h1>Watches</h1>
         <div className="cont">
        <Card name="Casio" image="https://m.media-amazon.com/images/I/61wzQ5j0GUL.jpg" price="₹9,995"/>
        <Card name="Joker&Witch" image="https://jokerandwitch.com/cdn/shop/files/AMWW895_2_3bd30960-e0f1-4f57-8063-0a9afee17ab2.jpg?v=1785501989&width=1080" price="₹2,799"/>
        <Card name="Timex" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwkebtYJeG2Ws0yGpTL16kyCm8LOhJWN-2UxpG_W0upQ&s=10" price="₹16,995 " />
</div>
        </>
    )
}
export default Watches;