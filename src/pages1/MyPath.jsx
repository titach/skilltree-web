import { useState } from "react";
import SkillsInput from "../components/SkillsInput";
import MyButton from "../components/MyButton";

const MAX_LENGTH = 150

export default function MyPath({ paths, onBack, onSubmit }) {
    const [name, setName] = useState("")
    const [skills, setSkills] = useState([])

    function handleSubmit(event) {
        event.preventDefault()
        if (name.trim() && skills.length > 0) {
            onSubmit({
                id: paths.length > 0
                    ? Math.max(...paths.map(path => path.id)) + 1
                    : 1,
                name: name.trim(),
                skills: skills.map((skill, index) => ({
                    id: index + 1,
                    name: skill,
                    progress: 0
                }))
            })
            setSkills([])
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
                <SkillsInput maxLength={MAX_LENGTH} skills={skills} onAdd={skill => setSkills([...skills, skill])} />
                <MyButton type="submit" name="submit" onClick={handleSubmit} disabled={!name.trim()} />
                <MyButton type="button" name="back" onClick={onBack} disabled={false} />
            </form>

        </main>
    )
}