// electron-builder 25 skips signing when there is no certificate, which leaves Electron's
// original signature invalid and makes macOS report the app as damaged. Ad-hoc sign instead.
const { execFileSync } = require('node:child_process')
const path = require('node:path')

exports.default = async function afterPack({ electronPlatformName, appOutDir, packager }) {
  if (electronPlatformName !== 'darwin' || process.env.CSC_LINK) return
  const app = path.join(appOutDir, `${packager.appInfo.productFilename}.app`)
  execFileSync('codesign', ['--force', '--deep', '--sign', '-', app], { stdio: 'inherit' })
}
