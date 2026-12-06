import Button from "./Button"
import AppleBasket from "./AppleBasket"


import LeftArrow from "url:../assests/images/Left-Arrow.jpg"
import RightArrow from "url:../assests/images/Right-Arrow.jpg"
import { useState } from "react";


function AppleCounter() {
    const [RightAppleCount, setRightAppleCount] = useState(10)
    const leftAppleCount = 10 - RightAppleCount
    function LeftBucket() {
        if (RightAppleCount > 0) {
            setRightAppleCount(RightAppleCount - 1)
        }
    }

    function RightBucket() {
        if (leftAppleCount > 0) {
            setRightAppleCount(RightAppleCount + 1)
        }
    }

    return (
        <section className="flex justify-between p-10 ">
            <AppleBasket BasketName="Left Basket" AppleCount={leftAppleCount} />
            <Button imageUrl={LeftArrow} clickHandler={LeftBucket} />
            <Button imageUrl={RightArrow} clickHandler={RightBucket} />
            <AppleBasket BasketName="Right Basket" AppleCount={RightAppleCount} />
        </section>
    );
}

export default AppleCounter;