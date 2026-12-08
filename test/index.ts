import * as path from 'path'
import Mocha from 'mocha'
import {glob} from 'glob'

export async function run(): Promise<void> {
  const mocha = new Mocha({ui: 'tdd', color: true})
  const files = await glob('**/*.test.js', {cwd: __dirname})
  files.forEach(file => mocha.addFile(path.resolve(__dirname, file)))

  return new Promise((resolve, reject) => {
    mocha.run(failures => {
      failures > 0 ? reject(new Error(`${failures} tests failed.`)) : resolve()
    })
  })
}
