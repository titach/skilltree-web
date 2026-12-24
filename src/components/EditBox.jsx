import { useState } from "react";
import MyButton from "./MyButton";
import EditForm from "./EditForm";
import checkDuplicate from "../hooks/checkDuplicate";
import updatePath from "../services/updatePath";
import updateSkill from "../services/updateSkill";
import updateProgress from "../services/updateProgress";

export default function EditBox({ target, category, maxValue, setPaths }) {
    const [isEditing, setIsEditing] = useState(false)
    const [val, setVal] = useState(target[1])

    function editValue(event) {
        event.preventDefault()
        if (isEditing === true) {
            if (category === "skill") {
                if (!checkDuplicate(target[2], val.trim())) {
                    setPaths(paths => paths.map(path =>
                        path.id === target[0]
                            ? {
                                ...path,
                                skills: path.skills.map(skill =>
                                    skill.name === target[1]
                                        ? {
                                            ...skill,
                                            name: val.trim()
                                        }
                                        : skill
                                )
                            }
                            : path
                    ))
                    updateSkill(target[0], { old_name: target[1], new_name: val.trim() }, category)
                } else {
                    alert("คุณมี skill นี้แล้ว!")
                    setIsEditing(!isEditing)
                    return
                }
            } else if (category === "progress") {
                setPaths(paths => paths.map(path =>
                    path.id === target[2]
                        ? {
                            ...path,
                            skills: path.skills.map(skill =>
                                skill.name === target[0]
                                    ? {
                                        ...skill,
                                        progress: val
                                    }
                                    : skill
                            )
                        }
                        : path
                ))
                updateProgress(target[2], { name: target[0], progress: val }, category)
            } else {
                setPaths(paths => paths.map(path =>
                    path.id === target[0]
                        ? { ...path, name: val.trim() }
                        : path
                ))
                updatePath(target[0], { name: val.trim() }, category)
            }
            // alert(`${category} เปลี่ยนแปลงเรียบร้อยแล้ว`)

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