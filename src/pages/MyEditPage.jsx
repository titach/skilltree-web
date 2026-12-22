
import MyButton from "../components/MyButton";
import EditList from "../components/EditList";
import { useState } from "react";
import EditBox from "../components/EditBox";


const MAX_LENGTH = 150

export default function MyEditPage({ onBack, target, setPaths }) {
    const [name, setName] = useState(target.name)

    function editname(event) {
        event.preventDefault()
        if (name.trim()) {
            setPaths(previous => previous.map(path =>
                path.id === target.id
                    ? { ...path, name: name.trim() }
                    : path
            ))
            alert("Path เปลี่ยนแปลงเรียบร้อยแล้ว")
        }
    }
    return (
        <main>
            <h2>แก้ไข path</h2>
            <form style={{ display: "grid", gap: "1rem", textAlign: "left", width: "min(26rem, 85vw)" }}>
                <label style={{ display: "grid", gap: "0.5rem" }}>
                    ชื่อ Path (สูงสุด {MAX_LENGTH} ตัวอักษร)
                    {/* <input
                        maxLength={MAX_LENGTH}
                        value={name}
                        onChange={event => setName(event.target.value)}
                    />
                    <MyButton type="submit" name="submit" onClick={editname} disabled={!name.trim()} /> */}
                    <EditBox target={[target.id, target.name]} category="path" maxValue={MAX_LENGTH} setPaths={setPaths}/>
                    ชื่อ Skills (สูงสุด {MAX_LENGTH} ตัวอักษร)
                    {target.skills.map(skill => 
                        <div key={skill.id}>
                            <EditBox target={[skill.id, skill.name, target.id]} category="skill" maxValue={MAX_LENGTH} setPaths={setPaths}/>
                            <EditBox target={[skill.id, skill.progress, target.id]} category="progress" maxValue={100} setPaths={setPaths}/>
                        </div>
                    )}
                </label>
                <MyButton 
                type="button" 
                name="back" 
                onClick={onBack} 
                />
            </form>
        </main>
    )
}