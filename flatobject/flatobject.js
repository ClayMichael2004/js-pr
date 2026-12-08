function flattenAndMap(obj, mapper) {
    const flattenedObject = {};
    let count = 0

    const walk=(curr, prefix = '')=>{
        for (const [key, value] of Object.entries(curr)) {
            const newKey = prefix ? `${prefix}.${key}` : key;
            if (val && typeof val === 'object' && !Array.isArray(val)) {
                walk(val, path)
            } else {
                flattened[path] = Array.isArray(val) ? val.map(mapper) : mapper(val)
                count++
            }
        }
    }
    walk(obj)
    return {flattenedObject, originalKeysCount: count, transformedKeysCount: count}
}