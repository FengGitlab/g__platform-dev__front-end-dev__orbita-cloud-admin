function camelToMidLine(str) {
  let temp = str.replace(/[A-Z]/g, function (match) {
    return '-' + match.toLowerCase()
  })
  if (temp.slice(0, 1) === '-') {
    temp = temp.slice(1)
  }
  return temp
}

export function findSuperComponent(comp, name) {
  if (
    comp.$options &&
    comp.$options._componentTag &&
    camelToMidLine(comp.$options._componentTag) === camelToMidLine(name)
  ) {
    return comp
  }
  if (comp.$parent) {
    return findSuperComponent(comp.$parent, name)
  }
}

export function findSubComponents(comp, name) {
  let children = comp.$children.filter(child => {
    return child.$options &&
      child.$options._componentTag &&
      camelToMidLine(child.$options._componentTag) === camelToMidLine(name)
  })

  if (children && children.length > 0) {
    return children
  }

  for (let child of comp.$children) {
    if (child.$children && child.$children.length > 0) {
      children = findSubComponents(child, name)
      if (children && children.length > 0) {
        return children
      }
    }
  }

  return []
}