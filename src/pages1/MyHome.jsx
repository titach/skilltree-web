import MyButton from "../components/MyButton";
import Dropdown from "../components/Dropdown";

export default function MyHome({ onPathPage, paths, onEdit, onDelete }) {

    // const [open, setOpen] = useState(false)
    // const [skills, setSkills] = useState(null)

    // useEffect(() => {
    //     // ถ้า Dropdown ยังไม่เปิด ให้จบการทำงาน
    //     if (!open || skills !== null) {
    //         // setSkills(skill)
    //         return
    //     }

    //     async function fetchSkills() {
    //         try {
    //             const response = await api.get(`/paths/${path.id}/skills`)
    //             setSkills(response.data)
    //         } catch (error) {
    //             console.log(error)
    //             setSkills(skill)
    //         }
    //     }

    //     fetchSkills()
    // }, [open, path.id, skills])


    // function handleDeletePath() {
    //     onDelete(path.id)
    // }

    // function handleDeleteSkill(skillId) {
    //     setSkills(previous =>
    //         previous.filter(item => item.id !== skillId)
    //     )
    // }

    // function handleEdit() {
    //     onEdit(path.id)
    // }

    return (
        <main>
            <MyButton
                type="button"
                name="สร้าง Learning Path"
                onClick={onPathPage}
                disabled={false}
            />

            {paths.length > 0 && paths.map((path) => (

                <Dropdown
                    key={path.id}
                    path={path}
                    skill={path.skills}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
                // <div key={path.id}>
                //     <MyButton
                //         type="button"
                //         name={path.name}
                //         onClick={() => setOpen(!open)}
                //         disabled={false}
                //     />
                //     {open && (
                //         <ul>
                //             {skills?.map((skill, index) =>
                //                 <li key={index} style={{ textAlign: "left" }}>
                //                     {skill.name} {skill.progress}%
                //                     <MyButton type="button" name="แก้ไข" disabled={false} />
                //                     <MyButton type="button" name="ลบ" disabled={false} onClick={() => handleDeleteSkill(skill.id)} />
                //                 </li>
                //             )}
                //         </ul>
                //     )}
                //     <MyButton type="button" name="แก้ไข" disabled={false} onClick={handleEdit} />
                //     <MyButton type="button" name="ลบ" disabled={false} onClick={handleDeletePath} />
                // </div>
            ))}
        </main>
    )
}