import { createRoot } from "react-dom/client"
import phone from './product.json'

function card(key, image, product_name, company_name, price) {
    return (<div className="card" key={key}>
        <img src={image}></img>
        <div className="content">
            <h3>{product_name}</h3>
            <p>{company_name}</p>
            <p><b>`${price}`</b></p>
        </div>
    </div>)
}

const container = [
    phone.map((obj) => {
        return card(obj.key, obj.img, obj.name, obj.company, obj.price)
    })
]

const root = createRoot(document.getElementById('root'))

root.render(container)