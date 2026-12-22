
function skillModelEdit(path, target, category) {
    const newSkill = {
        ...path,
        skills: path.skills.map(skill =>
            skill.id === target[0]
                ? {
                    ...skill,
                    category
                }
                : skill
        )
    }
    return newSkill
}