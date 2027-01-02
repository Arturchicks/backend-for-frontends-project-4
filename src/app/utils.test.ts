import { test, expect } from 'vitest'
import Utils from './utils.ts'

const URL_HTTPS = 'https://ru.hexlet.io/projects/4/members/55162?step=2'
const URL_HTTP = 'http://ru.hexlet.io/projects/4/members/55162?step=2'
const URL_HTTPS_UPPERCASE = 'HTTPS://ru.hexlet.io/projects/4/members/55162?step=2'
const URL_HTTP_UPPERCASE = 'HTTP://ru.hexlet.io/projects/4/members/55162?step=2'
const URL_HTTPS_WRONG = 'https:///////ru.hexlet.io/////projects/////4/////members////55162?step=2/////'
const URL_HTTPS_WRONG_PROTOCOL = 'hps:///////ru.hexlet.io/////projects/////4/////members////55162?step=2/////'
const FILENAME_CORRECT = 'ru-hexlet-io-projects-4-members-55162-step-2.html'

test('Корректно обрабатывает https', () => {
    const filename = Utils.getFileNameHtml(URL_HTTPS)
    expect(filename).toBe(FILENAME_CORRECT)
})

test('Корректно обрабатывает http', () => {
    const filename = Utils.getFileNameHtml(URL_HTTP)
    expect(filename).toBe(FILENAME_CORRECT)
})

test('Корректно обрабатывает HTTP', () => {
    const filename = Utils.getFileNameHtml(URL_HTTP_UPPERCASE)
    expect(filename).toBe(FILENAME_CORRECT)
})

test('Корректно обрабатывает HTTPS', () => {
    const filename = Utils.getFileNameHtml(URL_HTTPS_UPPERCASE)
    expect(filename).toBe(FILENAME_CORRECT)
})

test('Убирает все символы кроме букв и цифр, добавляя тире и расширение html', () => {
    const filename = Utils.getFileNameHtml(URL_HTTPS)
    expect(filename).toBe(FILENAME_CORRECT)
})

test('Корректно обрабатывает невалидный URL', () => {
    const filename = Utils.getFileNameHtml(URL_HTTPS_WRONG)
    expect(filename).toBe(FILENAME_CORRECT)
})

test('Выбрасывает исключение при невалидном протоколе', () => {
    expect(() => Utils.getFileNameHtml(URL_HTTPS_WRONG_PROTOCOL)).toThrow(new Error('Invalid protocol'))
})
