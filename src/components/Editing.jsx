import { useState } from "react"
import MyButton from "./MyButton"

export default function Editing({ target, setPaths, maxLength }) {
    const [name, setName] = useState(target.name)
    const [isEdit, setIsEdit] = useState(false)

    function editname(event) {
        event.preventDefault()
        if (name.trim()) {
            setPaths(previous => previous.map(path =>
                path.id === target.id
                    ? { ...path, name: name.trim() }
                    : path
            ))
            setName(name.trim())
            setIsEdit(false)
            alert("Path เปลี่ยนแปลงเรียบร้อยแล้ว")
        }
    }

    function handleEdit() {
        setIsEdit(!isEdit)
    }

    return (
        <div>
            {isEdit ? (
                <input
                    // defaultValue={target.name}
                    maxLength={maxLength}
                    value={name}
                    onChange={event => setName(event.target.value)}
                />
            ) : name}
            <MyButton
                type={isEdit ? "submit" : "button"}
                name={isEdit ? "ยืนยัน" : "แก้ไข"}
                onClick={isEdit ? editname : handleEdit}
                disabled={isEdit ? !name.trim() : false} />
        </div>
    )
}