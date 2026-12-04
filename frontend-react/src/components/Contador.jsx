import { useState } from "react";

function Contador() {
    const [cuenta, setCount] = useState(0);

    return (
        <div className="flex flex-col items-center gap-3 p-6 bg-paper rounded-card shadow-float">
            <p className="text-4xl font-extrabold text-accent">Contador: {cuenta}</p>
            <div className="flex gap-3">
                <button
                    onClick={() => setCount(cuenta > 0 ? cuenta - 1 : 0)}
                    className="w-10 h-10 bg-gray-100 rounded-card font-bold text-xl"
                >
                    -
                </button>
                <button
                    onClick={() => setCount(cuenta + 1)}
                    className="w-10 h-10 bg-accent text-paper rounded-card font-bold text-xl"
                >
                    +
                </button>
            </div>
        </div>
    );
}

export default Contador;
