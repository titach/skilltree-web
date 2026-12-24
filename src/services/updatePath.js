import api from "./api"

async function updatePath(id, path, category) {
    try {
        const response = await api.put(`paths/${id}`, path)
        alert(response.data.message)
    } catch (error) {
        console.log(error)
        alert(`${category} เปลี่ยนแปลงเรียบร้อยแล้ว`)
    }
}

export default updatePath