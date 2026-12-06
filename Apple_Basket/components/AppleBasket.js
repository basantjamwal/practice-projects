export default function Basket({ BasketName, AppleCount }) {
    return (
        <div >
            <h3 className="font-bold size-max">Apple Count in {BasketName} :</h3>
            <span className="font-medium">{AppleCount}</span>
        </div>
    )
}