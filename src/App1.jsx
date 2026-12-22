
import { useEffect, useState } from "react"
import MyHome from "./pages/MyHome"
import MyPath from "./pages/MyPath"
import api from "./services/api"
import MyEditPage from "./pages/MyEditPage"


function App1() {

  const [page, setPage] = useState("MyHome")
  const [paths, setPaths] = useState([])
  const [isCreated, setIsCreated] = useState(null)
  const [editingPath, setEditingPath] = useState(null)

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

  useEffect(() => {
    // เขียนถ้าไม่ได้กด submit ให้ออก
    if (isCreated === null) {
      return
    }
    async function createPath() {
      try {
        const responsePath = await api.post("/paths", isCreated)
        const id = responsePath.data.id
        const responseSkill = await api.post(`paths/${id}/skills`, isCreated.skills)
        alert(`${responsePath.data.message}\n${responseSkill.data.message}`)
        setIsCreated(null)
      } catch (error) {
        console.log(error)
      }
    }

    createPath()
  }, [isCreated])

  function handleCreate(path) {
    setPaths(paths => [...paths, path])
    setIsCreated(path)
    setPage("MyHome")
  }

  // ลบ Path
  function handleDelete(pathId) {
    setPaths(previous =>
      previous.filter(item => item.id !== pathId)
    )
  }

  function handleEdit(pathId) {
    const selectedPath = paths.find(item => item.id === pathId)

    if (!selectedPath) return

    setEditingPath(selectedPath)
    setPage("MyEditPage")
  }

  return (
    <>
      {page === "MyHome" ? (
        <MyHome
          onPathPage={() => setPage("MyPath")}
          paths={paths}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ) : page === "MyPath" ? (
        <MyPath
          onBack={() => setPage("MyHome")}
          onSubmit={handleCreate}
          paths={paths}
        />
      ) : (
        <MyEditPage
          onBack={() => setPage("MyHome")}
          path={editingPath}
        />
      )}
    </>
  )
}

export default App1
