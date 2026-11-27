import Card from "./Card";

function Mobiles(){
    return(
        <>
        <h1>Mobiles</h1>
         <div className="cont">
        <Card name="Iphone" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST8GKqMP-Vh4-yPhqN9J-w5b4cq3E6wdEugkcSIaF4oxscbw5EKsWuJ7LB&s=10" price="₹1,45,900"/>
        <Card name="One Plus" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR88Xq7XUJzJ7CUEuxRIiyb2YwXpGJyXQMgTpTc3BQKXQ&s=10" price=" ₹46,999"/>
        <Card name="Sasung" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0i4otNkjEeiznOwXCEuhZ46sI8kmLBR5-uDk_h9sZiQ&s=10" price="₹25,499"/>

</div>
        </>
    )
}
export default Mobiles;