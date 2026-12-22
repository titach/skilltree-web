import { useState } from "react";
import MyButton from "./MyButton";
import EditForm from "./EditForm";

export default function EditBox({ target, category, maxValue, setPaths }) {
    const [isEditing, setIsEditing] = useState(false)
    const [val, setVal] = useState(target[1])

    function editValue(event) {
        event.preventDefault()
        if (isEditing === true) {
            if (category === "skill") {
                setPaths(paths => paths.map(path =>
                    path.id === target[2]
                        ? {
                            ...path,
                            skills: path.skills.map(skill =>
                                skill.id === target[0]
                                    ? {
                                        ...skill,
                                        name: val
                                    }
                                    : skill
                            )
                        }
                        : path
                ))
            } else if (category === "progress") {
                setPaths(paths => paths.map(path =>
                    path.id === target[2]
                        ? {
                            ...path,
                            skills: path.skills.map(skill =>
                                skill.id === target[0]
                                    ? {
                                        ...skill,
                                        progress: val
                                    }
                                    : skill
                            )
                        }
                        : path
                ))
            } else {
                setPaths(paths => paths.map(path =>
                    path.id === target[0]
                        ? { ...path, name: val }
                        : path
                ))
            }
            alert(`${category} เปลี่ยนแปลงเรียบร้อยแล้ว`)
        }


        setIsEditing(!isEditing)
    }

    function handleDataChage(data) {
        setVal(data)
    }

    return (
        <>
            {isEditing ?
                <EditForm
                    target={target}
                    category={category}
                    maxValue={maxValue}
                    onSendData={handleDataChage}
                />
                :
                <span>
                    {val}
                </span>
            }
            <MyButton
                type="button"
                name={isEditing ? "ยืนยัน" : "แก้ไข"}
                onClick={editValue}
                disabled={isEditing && category !== "progress" ? !val.trim() : false}
            />
        </>
    )
}