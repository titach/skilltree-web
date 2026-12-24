import MyButton from "../components/MyButton";
import { useEffect, useState } from "react";
import EditBox from "../components/EditBox";
import SkillInput from "../components/SkillInput";
import api from "../services/api";
import deleteSkill from "../services/deleteSkill";
import createSkill from "../services/createSkill";

const MAX_LENGTH = 150

export default function MyEditPage({ onBack, target, setPaths }) {
    const skills = target.skills ?? []
    const [isUpdated, setIsUpdated] = useState(false)

    useEffect(() => {
        // if (skills === target.skills) {
        //     return
        // }
        async function fetchSkills() {
            try {
                const response = await api.get(`/paths/${target.id}/skills`)

                setPaths(paths => paths.map(path =>
                    path.id === target.id
                        ? { ...path, skills: response.data }
                        : path
                ))
            } catch (error) {
                console.log(error)
            }
        }
        fetchSkills()
    }, [target.id, setPaths])

    function removeVale(skillName) {
        setPaths(paths => paths.map(path =>
            path.id === target.id
                ? {
                    ...path,
                    skills: path.skills.filter(skill =>
                        skill.name !== skillName
                    )
                }
                : path
        ))
        deleteSkill(target.id, { name: skillName })
        // setIsUpdated(previous => !previous)

        // setSkills(skills => skills.filter(skill =>
        //     skill.name !== skillName
        // ))
    }

    function addSkill(skill) {
        setPaths(paths => paths.map(path =>
            path.id === target.id
                ? {
                    ...path,
                    skills: [...path.skills ?? [], {
                        id: Math.max(0, ...(path.skills ?? []).map(s => s.id)) + 1,
                        name: skill,
                        progress: 0
                    }]
                }
                : path
        ))
        createSkill(target.id, [{ name: skill }])
        // setIsUpdated(previous => !previous)
        // setSkills(skills => [...skills, {
        //     id: Math.max(0, ...skills.map(s => s.id)) + 1,
        //     name: skill,
        //     progress: 0
        // }])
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
                    <EditBox target={[target.id, target.name]} category="path" maxValue={MAX_LENGTH} setPaths={setPaths} />

                </label>
                <label>
                    ชื่อ Skills (สูงสุด {MAX_LENGTH} ตัวอักษร)
                    {skills.map(skill =>
                        <div key={skill.name}>
                            <EditBox
                                target={[
                                    target.id,
                                    skill.name,
                                    skills.map(skill => skill.name)
                                ]}
                                category="skill"
                                maxValue={MAX_LENGTH}
                                setPaths={setPaths}
                            />
                            <EditBox
                                target={[skill.name, skill.progress, target.id]}
                                category="progress"
                                maxValue={100}
                                setPaths={setPaths}
                            />
                            <MyButton
                                type="button"
                                name="ลบ"
                                onClick={() => removeVale(skill.name)}
                            />
                        </div>
                    )}
                </label>
                <SkillInput
                    maxLength={MAX_LENGTH}
                    skills={skills.map(skill => skill.name)}
                    onAdd={addSkill}
                />
                <MyButton
                    type="button"
                    name="back"
                    onClick={onBack}
                />
            </form>
        </main>
    )
}