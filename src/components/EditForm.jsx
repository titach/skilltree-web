import { useState } from "react"

export default function EditForm({ target, category, maxValue, onSendData }) {
    const [val, setVal] = useState(target[1])

    // function editValue(event) {
    //     event.preventDefault()
    //     if (val.trim()) {
    //         setPaths(paths => paths.map(path =>
    //             path.id === target[2]
    //                 ? {
    //                     ...path,
    //                     skills: path.skills.map(skill =>
    //                         skill.id === target[0]
    //                             ? {
    //                                 ...skill,
    //                                 name: category === "text" ? val : target[1],
    //                                 progress: category === "range" ? val : target[1]
    //                             }
    //                             : skill
    //                     )
    //                 }
    //                 : path
    //         ))
    //     }
    // }
    const handleChange = event => {
        // ส่งค่าที่พิมพ์กลับไปทันทีทุกครั้งที่มีการเปลี่ยนแปลง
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