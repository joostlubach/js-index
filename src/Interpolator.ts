import {camelCase, upperFirst, snakeCase, kebabCase, startCase} from 'lodash'
import {applyAcronyms} from './util'

export interface Options {
  quotes?:   'double' | 'single'
  acronyms?: string[]
}

export interface Interpolation {
  replacement: string
  options:     InterpolationOptions
}

export interface InterpolationOptions {
  quoted?: boolean
}

const INTERPOLATION_REGEXP = /(?:\\)?\$\{(.*?)\}/g
const PARSE_REGEXP = /^(.*?)(?:\/(.+)\/(.*)\/(.*?))?(?::(.*))?$/

const MODIFIERS: {[name: string]: (s: string, options: Options) => string} = {
  lower:  (s: string) => s.toLowerCase(),
  upper:  (s: string) => s.toUpperCase(),
  camel:  (s: string, options: Options) => applyAcronyms(camelCase(s), options.acronyms || []),
  pascal: (s: string, options: Options) => applyAcronyms(upperFirst(camelCase(s)), options.acronyms || []),
  kebab:  kebabCase,
  snake:  snakeCase,
  dot:    (s: string) => kebabCase(s).replace(/-/g, '.'),
  title:  startCase,
}

export default class Interpolator {

  constructor(readonly options: Options = {}) {}

  readonly interpolations: {[placeholder: string]: Interpolation} = {}
  
  add(placeholder: string, replacement: string, options: InterpolationOptions = {}) {
    this.interpolations[placeholder] = {replacement, options}
  }

  interpolate(string: string) {
    return string.replace(INTERPOLATION_REGEXP, (all, content) => {
      const match = content
        .replace(/\\\//g, '仮仮仮') // Replace any slash by some placeholder
        .match(PARSE_REGEXP)
      if (match == null) { return all }

      if (all.charAt(0) === '\\') {
        return all.slice(1)
      }

      // Change all the placeholders back.
      let [, name, search, replace, reModifiers, rest = ''] = match
      name        = name.replace(/仮仮仮/g, '/')
      search      = search && search.replace(/仮仮仮/g, '/')
      replace     = replace && replace.replace(/仮仮仮/g, '/')
      reModifiers = reModifiers && reModifiers.replace(/仮仮仮/g, '/')
      rest        = rest.replace(/仮仮仮/g, '/')


      const interpolation = this.interpolations[name]
      if (interpolation == null) { return all }

      const params = rest.split(':')
      const quoted = interpolation.options.quoted || params.indexOf('quoted') !== -1
      const modifiers = params.map(p => MODIFIERS[p]).filter(Boolean)

      let replacement = interpolation.replacement
      if (search) {
        const regexp = new RegExp(search, reModifiers)
        replacement = replacement.replace(regexp, replace)
      }
      for (const modifier of modifiers) {
        replacement = modifier(replacement, this.options)
      }
      if (quoted) {
        replacement = this.quote(replacement)
      }

      return replacement
    })
  }

  quote(string: string) {
    if (this.options.quotes === 'double') {
      return `"${string.replace('"', '\\"')}"`
    } else {
      return `'${string.replace('\'', '\\\'')}'`
    }
  }

}