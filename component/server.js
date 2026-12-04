import { createRoot } from "react-dom/client"
import phone from './product.json'

function Card({ image, productName, companyName, price }) {
    return (
        <div className="card">
            <img src={image} alt={productName} />
        <div className="content">
            <h3>{productName}</h3>
            <p>{companyName}</p>
            <p><b>${price}</b></p>
        </div>
        </div>
    )
}

const container = phone.map((product) => (
    <Card
        key={product.key}
        companyName={product.company}
        image={product.img}
        price={product.price}
        productName={product.name}
    />
))

const root = createRoot(document.getElementById('root'))

root.render(container)