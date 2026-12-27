/* Changed by Bedrock.engineer to run on three.js r167, see README.md in speckle-viewer/ */
import JsLogger, { type GlobalLogger } from 'js-logger'
import { has, get } from 'lodash-es'

const Logger = (
  has(JsLogger, 'warn') ? JsLogger : get(JsLogger, 'default')
) as GlobalLogger
export default Logger
