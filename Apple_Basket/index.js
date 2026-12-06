import { createRoot } from "react-dom/client";
import App from "./App"

const Root = createRoot(document.getElementById('root'))

function render() {
    Root.render(<App onRender={render} />);
}

render();