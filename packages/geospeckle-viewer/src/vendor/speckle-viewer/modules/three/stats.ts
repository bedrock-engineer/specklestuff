/* Changed by Bedrock.engineer to run on three.js r167, see README.md in speckle-viewer/ */
import StatsImport from 'three/examples/jsm/libs/stats.module.js'

export type Stats = StatsImport

// Workaround for broken three.js types
const Stats = StatsImport as unknown as () => Stats
export default Stats
