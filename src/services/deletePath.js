import api from "./api"

async function deletePath(id) {
    try {
        const response = await api.delete(`paths/${id}`, id)
        alert(response.data.message)
    } catch (error) {
        console.log(error)
    }
}

export default deletePath