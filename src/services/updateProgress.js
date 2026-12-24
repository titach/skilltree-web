import api from "./api"

async function updateProgress(id, progress, category) {
    try {
        const response = await api.patch(`skills/${id}/progress`, progress)
        alert(response.data.message)
    } catch (error) {
        console.log(error)
        alert(`${category} เปลี่ยนแปลงเรียบร้อยแล้ว`)
    }
}

export default updateProgress