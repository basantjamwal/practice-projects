import React from "react";
import AppleCounter from "./components/AppleCounter"

export default function App({ onRender }) {
    return (
        <div className="bg-amber-400">
            <AppleCounter onRender={onRender} />
        </div>
    )
}