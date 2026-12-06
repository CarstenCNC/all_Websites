$ErrorActionPreference = 'Stop'
Push-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
try {
    $runtimeOptions = @()
    if (Test-Path -LiteralPath '.env' -PathType Leaf) {
        $runtimeOptions += '--env-file=.env'
    }
    & node @runtimeOptions scripts/build.mjs
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    & node @runtimeOptions server.mjs
    exit $LASTEXITCODE
} finally {
    Pop-Location
}
