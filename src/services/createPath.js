import api from "./api"

async function createPath(isCreated) {
    try {
        const responsePath = await api.post("/paths", isCreated)
        const id = responsePath.data.id
        const responseSkill = await api.post(`paths/${id}/skills`, isCreated.skills)
        alert(`${responsePath.data.message}\n${responseSkill.data.message}`)
    } catch (error) {
        console.log(error)
    }
}

export default createPath