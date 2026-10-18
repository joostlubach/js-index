import * as assert from 'assert'
import applyAcronyms from '../src/util/applyAcronyms'

suite("applyAcronyms", () => {

  const acronyms = ['URL', 'HTTP']

  test("uppercases acronyms in pascal case", () => {
    assert.equal(applyAcronyms('UrlParser', acronyms), 'URLParser')
    assert.equal(applyAcronyms('HttpClient', acronyms), 'HTTPClient')
    assert.equal(applyAcronyms('BaseUrl', acronyms), 'BaseURL')
  })

  test("uppercases non-leading acronyms in camel case", () => {
    assert.equal(applyAcronyms('fetchUrl', acronyms), 'fetchURL')
    assert.equal(applyAcronyms('makeHttpUrl', acronyms), 'makeHTTPURL')
  })

  test("keeps a leading acronym lowercase in camel case", () => {
    assert.equal(applyAcronyms('urlParser', acronyms), 'urlParser')
    assert.equal(applyAcronyms('url', acronyms), 'url')
  })

  test("leaves already uppercased acronyms intact", () => {
    assert.equal(applyAcronyms('URLParser', acronyms), 'URLParser')
    assert.equal(applyAcronyms('parseURL', acronyms), 'parseURL')
  })

  test("does not touch partial word matches", () => {
    assert.equal(applyAcronyms('Urlish', acronyms), 'Urlish')
    assert.equal(applyAcronyms('Curl', acronyms), 'Curl')
  })

  test("handles digits", () => {
    assert.equal(applyAcronyms('Http2Server', acronyms), 'HTTP2Server')
  })

  test("matches acronyms case-insensitively", () => {
    assert.equal(applyAcronyms('ApiClient', ['api']), 'APIClient')
  })

  test("does nothing without acronyms", () => {
    assert.equal(applyAcronyms('UrlParser', []), 'UrlParser')
  })

})
