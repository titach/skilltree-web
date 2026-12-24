import { useEffect, useState } from "react"
import MyButton from "./MyButton"
import List from "./List"
import api from "../services/api"
import deletePath from "../services/deletePath"
import SkillInput from "./SkillInput"

export default function Dropdown({ path, setPaths, onEdit }) {
    const [open, setOpen] = useState(false)
    const [skills, setSkills] = useState(path.skills ?? null)

    useEffect(() => {
        if (!open || skills !== null) {
            return
        }
        async function fetchSkills() {
            try {
                const response = await api.get(`/paths/${path.id}/skills`)
                setSkills(response.data)
            } catch (error) {
                console.log(error)
                setSkills(path.skills)
            }
        }
        fetchSkills()
    }, [open, path.id, skills])

    function handleEdit() {
        onEdit(path.id)
    }

    function handleRemove() {
        setPaths(paths => paths.filter(item => item.id !== path.id))
        deletePath(path.id)
    }

    return (
        <div>
            <MyButton
                type="button"
                name={path.name}
                onClick={() => setOpen(!open)}
            />
            {open && skills !== null && (
                <List object={skills} flag={0} />
            )}
            {/* <SkillInput
                maxLength={150}
                skills={skills}
                onAdd={skill => setSkills([...skills, skill])}
            /> */}
            
            <MyButton
                type="button"
                name="แก้ไข"
                onClick={handleEdit}
            />
            <MyButton
                type="button"
                name="ลบ"
                onClick={handleRemove}
            />
            <hr style={{ borderTop: "1px dashed"}}/>
        </div>
    )
}