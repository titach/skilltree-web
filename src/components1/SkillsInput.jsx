import { useState } from "react";
import MyButton from "./MyButton";
import List from "./List";

export default function SkillsInput({ maxLength, skills, onAdd }) {
    const [skill, setSkill] = useState("")
    const trimmedSkill = skill.trim()
    const isDuplicate = skills.some(name => name.trim().toLowerCase() === trimmedSkill.toLowerCase())
    const canAdd = trimmedSkill !== "" && !isDuplicate

    function addSkill() {
    if (canAdd) {
        onAdd(trimmedSkill)
        setSkill("")
    } else {
        alert("กรุณาเพิ่ม skill ที่ไม่ซ้ำกัน!")
    }
  }
    return (
        <div style={{ display: "grid", gap: "0.5rem" }}>
            <label htmlFor="skill">Skill ที่ต้องเรียน (สูงสุด {maxLength} ตัวอักษร)</label>
            <div style={{ display: "flex", gap: "0.5rem" }}>
                <input
                    id="skill"
                    maxLength={maxLength}
                    value={skill}
                    onChange={event => setSkill(event.target.value)}
                    onKeyDown={event => event.key === "Enter" && event.preventDefault()}
                    placeholder="เช่น JavaScript"
                    style={{ flex: 1, minWidth: 0, padding: "0.75rem" }}
                />
                <MyButton type="button" name="Add" onClick={addSkill} disabled={!skill.trim()} />
            </div>
            {skills.length > 0 && (
                // <ul style={{ overflowWrap: "anywhere" }}>
                //     {skills.map((name, index) =>
                //         <li key={index}>{name}</li>
                //     )}
                // </ul>
                <List object={skills} flag={1}/>
            )}
        </div>
    )
}