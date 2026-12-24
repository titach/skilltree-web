import api from "./api"

async function deleteSkill(id, skill) {
    try {
        const response = await api.delete(`paths/${id}/skills`, { data: skill })
        alert(response.data.message)
    } catch (error) {
        console.log(error)
    }
}

export default deleteSkill