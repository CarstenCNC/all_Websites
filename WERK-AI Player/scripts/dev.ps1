param(
    [ValidateRange(1, 65535)]
    [int]$Port = 4200
)

$ErrorActionPreference = 'Stop'
$projectDirectory = Split-Path -Parent $PSScriptRoot

Push-Location -LiteralPath $projectDirectory
try {
    if (-not (Test-Path -LiteralPath 'node_modules/.bin/ng.cmd')) {
        npm.cmd ci
        if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    }

    npm.cmd start -- --port $Port
    exit $LASTEXITCODE
}
finally {
    Pop-Location
}
