function obtenerSiguienteID(arrObj) {
  if (arrObj.length === 0) return 1
  const postId = arrObj.slice(-1)[0]
  return postId.id + 1
}

export {
  obtenerSiguienteID
}