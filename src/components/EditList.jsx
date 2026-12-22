// ส่งค่า edit ได้ทั้ง skill และ progress

import { useState } from "react"
import MyButton from "./MyButton"
import SkillInput from "./SkillInput"

export default function EditList({ object, setPaths }) {
    const [editingNameId, setEditingNameId] = useState(null)
    const [editingProgressId, setEditingProgressId] = useState(null)
    const [val, setVal] = useState(0)
    const [skills, setSkills] = useState(object.skills)

    function handleEdit(id, isProgressed) {
        if (!isProgressed) {
            setEditingNameId(editingNameId === id ? null : id)
        } else {
            if (editingProgressId === id) {
                setPaths(previous => previous.map(path =>
                    path.id === object.id
                        ? {
                            ...path,
                            skills: path.skills.map(skill =>
                                skill.id === id
                                    ? { ...skill, progress: val }
                                    : skill
                            )
                        }
                        : path
                ))
                setSkills(previous => previous.map(skill =>
                    skill.id === id
                        ? { ...skill, progress: val }
                        : skill
                ))
            }
            setEditingProgressId(editingProgressId === id ? null : id)
        }
    }
    return (
        skills.map(list =>
            <div key={list.id} style={{ textAlign: "left" }}>
                {editingNameId === list.id ? (
                    <input defaultValue={list.name} />
                ) : list.name}

                <MyButton
                    type="button"
                    name={editingNameId === list.id ? "ยืนยัน" : "แก้ไข"}
                    onClick={() => handleEdit(list.id, false)}
                />

                {editingProgressId === list.id ? (
                    <input
                        type="range"
                        // defaultValue={list.progress}
                        min={0}
                        max={100}
                        value={val}
                        onChange={(e) => setVal(Number(e.target.value))}
                    />

                ) : list.progress}
                <MyButton
                    type="button"
                    name={editingProgressId === list.id ? "ยืนยัน" : "แก้ไข"}
                    onClick={() => handleEdit(list.id, true)}
                />
                {/* <input
                    type="range"
                    min={0}
                    max={100}
                    value={val}
                    onChange={(e) => setVal(Number(e.target.value))}
                />
                <span> ค่าที่เลือก: {val}</span> */}
                {/* <SkillInput
                    maxLength={150}
                    skills={skills}
                    onAdd={skill => setSkills([...skills, skill])}
                /> */}
            </div>
        )
    )
}