import { useState } from "react"

export default function EditForm({ target, category, maxValue, onSendData }) {
    const [val, setVal] = useState(target[1])

    const handleChange = event => {
        if (category !== "progress") {
            setVal(event.target.value)
            onSendData(event.target.value)
        }
        else {
            setVal(Number(event.target.value))
            onSendData(Number(event.target.value))
        }
    }

    return (
        <>
            {category !== "progress" ?
                <input
                    type="text"
                    maxLength={maxValue}
                    value={val}
                    onChange={handleChange}
                />
                :
                <input
                    type="range"
                    min={0}
                    max={maxValue}
                    value={val}
                    onChange={handleChange}
                />
            }
        </>
    )
}