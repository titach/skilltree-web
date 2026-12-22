import { useEffect, useState } from "react"
import MyCreatePath from "./pages/MyCreatePath"
import MyEditPage from "./pages/MyEditPage"
import MyHomePage from "./pages/MyHomePage"
import api from "./services/api"

function App() {
    const [page, setPage] = useState("MyHomePage")
    const [paths, setPaths] = useState([])
    const [path, setPath] = useState(null)
    const [isCreated, setIsCreated] = useState(null)

    useEffect(() => {
        async function fetchPaths() {
            try {
                const response = await api.get("/paths")
                setPaths(response.data)
            } catch (error) {
                console.log(error)
            }
        }
        fetchPaths()

    }, [isCreated])

    // useEffect(() => {
    //     if (isCreated === null) {
    //         return
    //     }
    //     async function createPath() {
    //         try {
    //             const responsePath = await api.post("/paths", isCreated)
    //             const id = responsePath.data.id
    //             const responseSkill = await api.post(`paths/${id}/skills`, isCreated.skills)
    //             alert(`${responsePath.data.message}\n${responseSkill.data.message}`)
    //             setIsCreated(null)
    //         } catch (error) {
    //             console.log(error)
    //         }
    //     }

    //     createPath()
    // }, [isCreated])

    function handleEdit(pathId) {
        const selectedPath = paths.find(item => item.id === pathId)
        if (!selectedPath) return
        setPath(selectedPath)
        setPage("MyEditPage")
    }
    return (
        <>
            {page === "MyHomePage" ? (
                <MyHomePage
                    onCreatePage={() => setPage("MyCreatePath")}
                    paths={paths}
                    setPaths={setPaths}
                    onEdit={handleEdit}
                />
            ) : page === "MyCreatePath" ? (
                <MyCreatePath
                    onBack={() => setPage("MyHomePage")}
                    paths={paths}
                    setPaths={setPaths}
                    setIsCreated={setIsCreated}
                />
            ) : (
                <MyEditPage
                    onBack={() => setPage("MyHomePage")}
                    target={path}
                    setPaths={setPaths}
                />
            )}
        </>
    )
}

export default App