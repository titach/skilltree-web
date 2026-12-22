import { useEffect, useState } from "react";
import MyButton from "./MyButton";
import api from "../services/api";

export default function Dropdown({ path, skill, onDelete, onEdit }) {
    const [open, setOpen] = useState(false)

    // เก็บรายการ Skills ที่ได้จาก Backend
    const [skills, setSkills] = useState(null)

    useEffect(() => {
        // ถ้า Dropdown ยังไม่เปิด ให้จบการทำงาน
        if (!open || skills !== null) {
            // setSkills(skill)
            return
        }

        async function fetchSkills() {
            try {
                const response = await api.get(`/paths/${path.id}/skills`)
                setSkills(response.data)
            } catch (error) {
                console.log(error)
                setSkills(skill)
            }
        }

        fetchSkills()
    }, [open, path.id, skills])

    // ส่ง ID กลับไปให้ App.jsx ลบ Path
    function handleDeletePath() {
        onDelete(path.id)
    }
    // ลบ Skill ภายใน Dropdown
    function handleDeleteSkill(skillId) {
        setSkills(previous =>
            previous.filter(item => item.id !== skillId)
        )
    }

    function handleEdit() {
        onEdit(path.id)
    }

    return (
        <div>
            <MyButton
                type="button"
                name={path.name}
                onClick={() => setOpen(!open)}
                disabled={false}
            />
            {open && (
                <ul>
                    {skills?.map((skill, index) =>
                        <li key={index} style={{ textAlign: "left" }}>
                            {skill.name} {skill.progress}%
                            <MyButton type="button" name="แก้ไข" disabled={false} />
                            <MyButton type="button" name="ลบ" disabled={false} onClick={() => handleDeleteSkill(skill.id)} />
                        </li>
                    )}
                </ul>
            )}
            <MyButton type="button" name="แก้ไข" disabled={false} onClick={handleEdit} />
            <MyButton type="button" name="ลบ" disabled={false} onClick={handleDeletePath} />
        </div>
    )
}