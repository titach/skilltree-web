import api from "./api"

async function updateSkill(id, skill, category) {
    try {
        const response = await api.put(`paths/${id}/skills`, skill)
        alert(response.data.message)
    } catch (error) {
        console.log(error)
        alert(`${category} เปลี่ยนแปลงเรียบร้อยแล้ว`)
    }
}

export default updateSkill