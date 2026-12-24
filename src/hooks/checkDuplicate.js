function checkDuplicate(texts, target) {
    const isDuplicate = texts.some(text => 
        text.trim().toLowerCase() === target.toLowerCase()
    )
    return isDuplicate
}

export default checkDuplicate