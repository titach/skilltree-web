function pathModel(paths, name, skills) {
    const newPath = {
        id: paths.length > 0
            ? Math.max(...paths.map(path => path.id)) + 1
            : 1,
        name: name.trim(),
        skills: skills.map((skill, index) => ({
            id: index + 1,
            name: skill,
            progress: 0
        }))
    }
    return newPath
}

export default pathModel
