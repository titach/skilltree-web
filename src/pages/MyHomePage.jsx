import Dropdown from "../components/Dropdown";
import MyButton from "../components/MyButton";

export default function MyHomePage({ onCreatePage, paths, setPaths, onEdit }) {
    return (
        <main>
            <MyButton
                type="button"
                name="สร้าง Learning Path"
                onClick={onCreatePage}
            />
            <hr style={{ border: "none", height: "2px", backgroundColor: '#2f3947' }} />
            {paths.length > 0 ? paths.map((path) => (
                <Dropdown
                    key={path.id}
                    path={path}
                    setPaths={setPaths}
                    onEdit={onEdit}
                />
            )) :
                <div style={{ border: "1px dashed LightGrey", padding: "50px" }}>
                    <small style={{ color: "grey" }}>
                        คุณยังไม่มี path
                    </small>
                    {/* <progress value={70} max={100}>70%</progress> */}
                </div>
            }
        </main>
    )
}