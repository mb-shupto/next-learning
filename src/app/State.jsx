import { useState } from 'react'

function State() {
    const [value, setValue] = useState(0);

    const add = () => {
        setValue(value + 1)
    }

    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <p>Value Added: {value}</p>
            <button
                onClick={add}
                className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
                Add Value
            </button>
        </div>
    )
}

export default State