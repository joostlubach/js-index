import * as assert from 'assert'
import Interpolator from '../src/Interpolator'

suite("Interpolator acronyms", () => {

  function interpolate(template: string, value: string, acronyms?: string[]) {
    const interpolator = new Interpolator({acronyms})
    interpolator.add('variable', value)
    return interpolator.interpolate(template)
  }

  test("applies acronyms to the pascal modifier", () => {
    assert.equal(interpolate('${variable:pascal}', 'url-parser', ['URL']), 'URLParser')
  })

  test("applies acronyms to the camel modifier", () => {
    assert.equal(interpolate('${variable:camel}', 'fetch-http-url', ['URL', 'HTTP']), 'fetchHTTPURL')
    assert.equal(interpolate('${variable:camel}', 'url-parser', ['URL']), 'urlParser')
  })

  test("does not apply acronyms to other modifiers", () => {
    assert.equal(interpolate('${variable:kebab}', 'UrlParser', ['URL']), 'url-parser')
    assert.equal(interpolate('${variable}', 'UrlParser', ['URL']), 'UrlParser')
  })

  test("leaves casing alone without acronyms", () => {
    assert.equal(interpolate('${variable:pascal}', 'url-parser'), 'UrlParser')
  })

})
