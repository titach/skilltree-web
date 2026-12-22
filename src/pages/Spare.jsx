import { useEffect, useState } from "react"
import MyButton from "../components/MyButton"
import SkillInput from "../components/SkillInput"
import api from "../services/api"

const MAX_LENGTH = 150

export default function MyCreatePath({ onBack, paths, setPaths }) {
    const [name, setName] = useState("")
    // const [path, setPath] = useState(null)
    const [skills, setSkills] = useState([])
    const [isCreated, setIsCreated] = useState(null)

    function handleSubmit(event) {
        event.preventDefault()
        if (name.trim() && skills.length > 0) {
            const newPath = {
                id: paths.length > 0
                    ? Math.max(...paths.map(path => path.id)) + 1
                    : 1,
                name: name.trim(),
                skills: skills.map((skill, index) => ({
                    id: index + 1,
                    name: skill,
                    progress: 0
                }))
            }
            // setPaths(paths => [...paths, newPath])
            setIsCreated(newPath)
            // setSkills([])
            // onBack()
        } else {
            alert("เพิ่ม skill อย่างน้อย 1 อย่าง")
        }
    }

    useEffect(() => {
        if (isCreated === null) {
            return
        }
        async function createPath() {
            try {
                const responsePath = await api.post("/paths", isCreated)
                const id = responsePath.data.id
                const responseSkill = await api.post(`paths/${id}/skills`, isCreated.skills)
                setPaths(previous => [
                    ...previous,
                    { ...isCreated, id: id }
                ])
                alert(`${responsePath.data.message}\n${responseSkill.data.message}`)
                setIsCreated(null)
                onBack()
            } catch (error) {
                console.log(error)
            }
        }

        createPath()
    }, [isCreated])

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