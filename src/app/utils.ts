const replaceSymbols = (value: string) => {
    let result = value.replaceAll(/[^a-z0-9]+/gi, '-')
    if (result.at(0) === '-') result = result.slice(1)
    if (result.at(-1) === '-') result = result.slice(0, -1)
    return result
}

const getFileName = (url: string) => {
    const prefix = url.toLowerCase().match(/^(http|https):\/\//g)?.[0]

    if (prefix === 'http://' || prefix === 'https://') {
        return replaceSymbols(url.slice(prefix.length))
    }
    throw new Error('Invalid protocol')
}

const getFileNameHtml = (url: string) => `${getFileName(url)}.html`

const getDirectoryNameFiles = (url: string) => `${getFileName(url)}_files`

const getFileExtension = (img: string) => {
    const m = img.match(/^data:[a-zA-Z]+\/(?<group1>[a-z]+)([+a-z]+)/)
    if (m?.groups) {
        return '.' + m.groups.group1
    } else {
        return '.' + img.substring(img.lastIndexOf('.')).replaceAll(/[^a-z0-9]+/gi, '')
    }
}

const Utils = {
    replaceSymbols,
    getFileName,
    getFileNameHtml,
    getDirectoryNameFiles,
    getFileExtension,
}

export default Utils
