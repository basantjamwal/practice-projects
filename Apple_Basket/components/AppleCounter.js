import Button from "./Button"
import AppleBasket from "./AppleBasket"


import LeftArrow from "url:../assests/images/Left-Arrow.jpg"
import RightArrow from "url:../assests/images/Right-Arrow.jpg"

const TotalCount = 10;

let LeftBasketApples = TotalCount;
let RightBasketApples = 0;

function AppleCounter({ onRender }) {
    function LeftBucket() {
        if (RightBasketApples === 0) return;
        LeftBasketApples++;
        RightBasketApples--;
        onRender();
    }

    function RightBucket() {
        if (LeftBasketApples === 0) return;
        LeftBasketApples--;
        RightBasketApples++;
        onRender();
    }

    return (
        <section className="flex justify-between p-10 ">
            <AppleBasket BasketName="Left Basket" AppleCount={LeftBasketApples} />
            <Button imageUrl={LeftArrow} clickHandler={LeftBucket} />
            <Button imageUrl={RightArrow} clickHandler={RightBucket} />
            <AppleBasket BasketName="Right Basket" AppleCount={RightBasketApples} />
        </section>
    );
}

export default AppleCounter;