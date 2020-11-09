export function deepCopyPojo(obj, cache = []) {
  if (obj === null || typeof obj !== 'object') {
    return obj
  }

  const hit = cache.filter(c => c.original === obj)[0]
  if (hit) {
    return hit.copy
  }

  const copy = Array.isArray(obj) ? [] : {}

  cache.push({
    original: obj,
    copy
  })
  Object.keys(obj).forEach(key => {
    copy[key] = deepCopyPojo(obj[key], cache)
  })

  return copy
}

export function copyValues(from, to) {
  let toCopy = deepCopyPojo(to)
  if (!from) {
    return toCopy
  }
  Object.keys(toCopy).forEach(key => {
    let fromVal = from
    if (fromVal[key] !== undefined) {
      fromVal = from[key]
    } else if (key.indexOf('.') > -1) {
      for (let part of key.split('.')) {
        fromVal = fromVal[part]
        if (fromVal == undefined) {
          break
        }
      }
    } else {
      fromVal = from[key]
    }
    if (fromVal !== undefined) {
      toCopy[key] = fromVal
    }
  })
  return toCopy
}