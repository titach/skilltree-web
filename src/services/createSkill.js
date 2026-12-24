import api from "./api"

async function createSkill(id, skill) {
    try {
        const response = await api.post(`paths/${id}/skills`, skill)
        alert(response.data.message)
    } catch (error) {
        console.log(error)
    }
}

export default createSkill