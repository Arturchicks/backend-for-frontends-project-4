#!/usr/bin/env node

import fsp from 'node:fs/promises'
import path from 'node:path'
import axios from 'axios'
import * as cheerio from 'cheerio'
import Utils from './utils.ts'

type Extracted = {
    src: string
    name: string
}

export const createFile = (url: string, output: string): Promise<{ data: string; filename: string }> => {
    return axios.get(url).then(({ data }) => {
        const filename = Utils.getFileNameHtml(url)
        return fsp.writeFile(path.join(output, filename), data).then(() => ({ data, filename }))
    })
}

export const extractData = (
    data: string,
): {
    loader: cheerio.CheerioAPI
    images: Extracted[]
    links: Extracted[]
    scripts: Extracted[]
} => {
    const loader = cheerio.load(data)
    const { images, links, scripts } = loader.extract({
        images: [
            {
                selector: 'img',
                value: (el) => {
                    const $el = loader(el)
                    return {
                        src: $el.attr('src') ?? '',
                        name: 'image',
                    }
                },
            },
        ],
        links: [
            {
                selector: 'link',
                value: (el) => {
                    const $el = loader(el)
                    return {
                        src: $el.attr('href') ?? '',
                        name: 'link',
                    }
                },
            },
        ],
        scripts: [
            {
                selector: 'script',
                value: (el) => {
                    const $el = loader(el)
                    return {
                        src: $el.attr('src') ?? '',
                        name: 'script',
                    }
                },
            },
        ],
    })
    return {
        loader,
        images,
        links,
        scripts,
    }
}

export const loadPage = (url: string, output: string) => {
    return createFile(url, output).then((file) => {
        const { loader, images, links, scripts } = extractData(file.data)
        const directory = Utils.getDirectoryNameFiles(url)
        const filesFiltered = [...images, ...links, ...scripts].filter(
            (file) => file.src && URL.canParse(file.src, url),
        )
        if (filesFiltered.length === 0) return
        return fsp.mkdir(path.join(output, directory), { recursive: true }).then(() => {
            let count = 0
            return new Promise<void>((resolve) => {
                filesFiltered.forEach((file, index) => {
                    axios
                        .get(new URL(file.src, url).href, { responseType: 'arraybuffer' })
                        .then((response) => {
                            const filepath = path.join(
                                directory,
                                `${index}-${file.name}${Utils.getFileExtension(file.src)}`,
                            )
                            return fsp
                                .writeFile(path.join(output, filepath), response.data, 'utf-8')
                                .then(() => {
                                    switch (file.name) {
                                        case 'image':
                                            loader(`img[src="${file.src}"]`).attr('src', filepath)
                                            break
                                        case 'link':
                                            loader(`link[href="${file.src}"]`).attr('href', filepath)
                                            break
                                        case 'script':
                                            loader(`script[src="${file.src}"]`).attr('src', filepath)
                                            break
                                    }
                                })
                                .catch((e) => console.error(`Ошибка записи файла ${file.name}\n${e}`))
                        })
                        .catch((e) => console.error(`Ошибка получения файла ${file.name}\n${e}`))
                        .finally(() => {
                            count++
                            if (count === filesFiltered.length) {
                                resolve()
                            }
                        })
                })
            }).then(() => fsp.writeFile(path.join(output, file.filename), loader.html()))
        })
    })
}

// loadPage('https://ru.hexlet.io/', process.cwd()).then(() => console.log('finished'))
