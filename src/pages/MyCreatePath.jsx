import { useEffect, useState } from "react"
import MyButton from "../components/MyButton"
import SkillInput from "../components/SkillInput"
import api from "../services/api"
import pathModel from "../services/pathModel"
import createPath from "../services/createPath"
import List from "../components/List"

const MAX_LENGTH = 150

export default function MyCreatePath({ onBack, paths, setPaths, setIsCreated }) {
    const [name, setName] = useState("")
    const [skills, setSkills] = useState([])

    function handleSubmit(event) {
        event.preventDefault()
        if (name.trim() && skills.length > 0) {
            const newPath = pathModel(paths, name, skills)
            setPaths(paths => [...paths, newPath])
            createPath(newPath)
            setIsCreated(newPath)
            // setSkills([])
            onBack()
        } else {
            alert("เพิ่ม skill อย่างน้อย 1 อย่าง")
        }
    }

    return (
        <main>
            <h2>สร้าง Learning Path</h2>
            <form style={{ display: "grid", gap: "1rem", textAlign: "left", width: "min(26rem, 85vw)" }}>
                <label style={{ display: "grid", gap: "0.5rem" }}>
                    ชื่อ Path (สูงสุด {MAX_LENGTH} ตัวอักษร)
                    <input
                        required
                        maxLength={MAX_LENGTH}
                        value={name}
                        onChange={event => setName(event.target.value)}
                        placeholder="เช่น Frontend Developer"
                        style={{ padding: "0.75rem" }}
                    />
                </label>
                <SkillInput
                    maxLength={MAX_LENGTH}
                    skills={skills}
                    onAdd={skill => setSkills([...skills, skill])}
                />
                {skills.length > 0 && (
                    <List object={skills} flag={1} />
                )}
                <MyButton
                    type="submit"
                    name="submit"
                    onClick={handleSubmit}
                    disabled={!name.trim()} />
                <MyButton
                    type="button"
                    name="back"
                    onClick={onBack} />
            </form>
        </main>
    )
}