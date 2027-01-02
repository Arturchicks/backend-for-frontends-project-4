import { afterAll, beforeAll, beforeEach, afterEach, describe, expect, test } from 'vitest'
import nock from 'nock'
import fsp from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { createFile, loadPage } from './index.ts'

beforeAll(() => {
    nock.disableNetConnect()
})
afterAll(() => {
    nock.enableNetConnect()
})

describe('Загрузка страницы', () => {
    let tmpdir: string
    beforeEach(async () => {
        tmpdir = await fsp.mkdtemp(path.join(os.tmpdir(), 'page-loader-'))
    })
    afterEach(async () => {
        await fsp.rm(tmpdir, { recursive: true })
    })

    test('Содержимое файла, название и путь соответствует ожидаемому', async () => {
        nock('https://ru.hexlet.io').get('/courses').reply(200, '<html></html>')
        const { data, filename } = await createFile('https://ru.hexlet.io/courses', tmpdir)
        expect(data).toBe('<html></html>')
        expect(filename).toBe('ru-hexlet-io-courses.html')
        expect(await fsp.readFile(path.join(tmpdir, filename))).toBeDefined()
    })

    test('Успешное создание директории с загруженными файлами', async () => {
        const htmlData = await fsp.readFile(path.join(process.cwd(), '__fixtures__', 'pageImages.html'))
        const fileData = await fsp.readFile(path.join(process.cwd(), '__fixtures__/assets', 'nodejs.png'))

        nock('https://ru.hexlet.io').get('/courses').reply(200, htmlData)
        nock('https://ru.hexlet.io').get('/assets/professions/nodejs.png').reply(200, fileData)
        nock('https://ru.hexlet.io').get('/assets/professions/nodejs2.png').reply(200, fileData)

        await loadPage('https://ru.hexlet.io/courses', tmpdir)
        const html = await fsp.readFile(path.join(tmpdir, 'ru-hexlet-io-courses.html'), 'utf-8')

        expect(html).toContain('src="ru-hexlet-io-courses_files/0-image.png"')
        expect(html).toContain('src="ru-hexlet-io-courses_files/1-image.png"')

        expect(await fsp.readFile(path.join(tmpdir, 'ru-hexlet-io-courses_files', '0-image.png'))).toEqual(fileData)
        expect(await fsp.readFile(path.join(tmpdir, 'ru-hexlet-io-courses_files', '1-image.png'))).toEqual(fileData)
    })
})
