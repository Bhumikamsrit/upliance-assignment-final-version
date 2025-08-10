export function evalFormula(formula: string, values: Record<string, any>): any {
  try {
    let expr = formula.replace(/\{\{(.*?)\}\}/g, (_, id) => {
      const v = values[id]
      if (v === undefined || v === null) return 'null'
      if (typeof v === 'string') {
        const date = Date.parse(v)
        if (!isNaN(date)) return `new Date(${JSON.stringify(v)})`
        return JSON.stringify(v)
      }
      return String(v)
    })
    // eslint-disable-next-line no-new-func
    const fn = new Function('return ('+expr+')')
    return fn()
  } catch (e) {
    return null
  }
}
