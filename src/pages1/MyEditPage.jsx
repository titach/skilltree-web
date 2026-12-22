import List from "../components/List";
import MyButton from "../components/MyButton";

const MAX_LENGTH = 150

export default function MyEditPage({ onBack, path }) {
    return (
        <main>
            <h2>แก้ไข path</h2>
            <form style={{ display: "grid", gap: "1rem", textAlign: "left", width: "min(26rem, 85vw)" }}>
                <label style={{ display: "grid", gap: "0.5rem" }}>
                    ชื่อ Path (สูงสุด {MAX_LENGTH} ตัวอักษร)
                    <input defaultValue={path.name}/>
                    {/* <List object={path.skills} flag={0}/> */}
                </label>
                <MyButton type="submit" name="submit" disabled={false} />
                <MyButton type="button" name="back" onClick={onBack} disabled={false} />
            </form>

        </main>
    )
}