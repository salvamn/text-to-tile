<#
.SYNOPSIS
  Genera el instalador de Windows (setup.exe) de Text to Tile en tu PC.

.DESCRIPTION
  Hecho por Cleridor · https://cleridor.cl

  1. Revisa lo que hace falta para compilar: Node.js, las herramientas de C++
     de Microsoft (Build Tools) y Rust. Si falta algo, te pregunta antes de
     instalarlo con winget (gratis, desde las fuentes oficiales).
  2. Usa el código de esta carpeta si el script está dentro del repositorio;
     si no, descarga el código de GitHub (sin necesidad de Git).
  3. Compila solo el instalador NSIS de Windows y lo copia a la carpeta de
     destino como «Text-to-Tile-<versión>-setup.exe».

  La primera compilación tarda bastante (10 a 20 minutos); las siguientes son
  mucho más rápidas porque se reutiliza lo ya compilado.

.PARAMETER Rama
  Rama de GitHub que se descarga cuando el script no está dentro del
  repositorio. Por defecto: main.

.PARAMETER Destino
  Carpeta donde queda el setup. Por defecto: «Text to Tile setup» en el
  Escritorio.

.PARAMETER SinPreguntar
  Instala lo que falte sin preguntar.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\generar-setup.ps1

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\generar-setup.ps1 -Rama claude/pegar-json
#>
[CmdletBinding()]
param(
  [string]$Rama = 'main',
  [string]$Destino = '',
  [switch]$SinPreguntar
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'   # Invoke-WebRequest es mucho más rápido sin la barra
$Repo = 'salvamn/text-to-tile'
$Trabajo = Join-Path $env:LOCALAPPDATA 'Cleridor\text-to-tile-build'
if (-not $Destino) { $Destino = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Text to Tile setup' }

function Paso($texto)  { Write-Host ''; Write-Host "==> $texto" -ForegroundColor Cyan }
function Ok($texto)    { Write-Host "    OK  $texto" -ForegroundColor Green }
function Aviso($texto) { Write-Host "    !   $texto" -ForegroundColor Yellow }
function Falla($texto) {
  Write-Host ''
  Write-Host "ERROR: $texto" -ForegroundColor Red
  Write-Host ''
  Read-Host 'Pulsa Enter para cerrar' | Out-Null
  exit 1
}
function Preguntar($texto) {
  if ($SinPreguntar) { return $true }
  $r = Read-Host "    ?   $texto [s/n]"
  return ($r -match '^\s*(s|si|sí|y|yes)\s*$')
}
function Existe($comando) { return [bool](Get-Command $comando -ErrorAction SilentlyContinue) }
function RefrescarPath {
  # Lee el PATH recién modificado por los instaladores sin tener que abrir otra ventana.
  $maquina = [Environment]::GetEnvironmentVariable('Path', 'Machine')
  $usuario = [Environment]::GetEnvironmentVariable('Path', 'User')
  $cargo = Join-Path $env:USERPROFILE '.cargo\bin'
  $env:Path = "$maquina;$usuario;$cargo"
}
function InstalarConWinget($id, $extra) {
  if (-not (Existe 'winget.exe')) {
    Falla "No encontré winget. Instala «Instalador de aplicación» desde Microsoft Store y vuelve a ejecutar el script."
  }
  $argumentos = @('install', '--id', $id, '-e', '--source', 'winget', '--accept-package-agreements', '--accept-source-agreements') + $extra
  & winget.exe @argumentos
  # 0 = instalado; -1978335189 / -1978335135 = ya estaba instalado (sin versión nueva)
  if ($LASTEXITCODE -ne 0 -and $LASTEXITCODE -ne -1978335189 -and $LASTEXITCODE -ne -1978335135) { Falla "winget no pudo instalar $id (código $LASTEXITCODE)." }
  RefrescarPath
}
function RutaVsWhere { return Join-Path ${env:ProgramFiles(x86)} 'Microsoft Visual Studio\Installer\vswhere.exe' }
function TieneCpp {
  $vswhere = RutaVsWhere
  if (-not (Test-Path $vswhere)) { return $false }
  $ruta = & $vswhere -products '*' -latest -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 -property installationPath
  return [bool]$ruta
}

Write-Host ''
Write-Host '  Text to Tile · generar el setup de Windows' -ForegroundColor White
Write-Host '  Hecho por Cleridor · cleridor.cl' -ForegroundColor DarkGray

if ($env:OS -ne 'Windows_NT') { Falla 'Este script es solo para Windows.' }
try { [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12 } catch { }
RefrescarPath

# ---------- 1. Requisitos ----------
Paso 'Revisando requisitos'

# Node.js 20 o superior
$nodeOk = $false
if (Existe 'node') {
  $v = (& node --version) -replace '^v', ''
  if ([int]($v.Split('.')[0]) -ge 20) { $nodeOk = $true; Ok "Node.js $v" }
  else { Aviso "Tienes Node.js $v; hace falta la 20 o más nueva." }
}
if (-not $nodeOk) {
  if (Preguntar 'Falta Node.js (LTS). ¿Lo instalo con winget?') { InstalarConWinget 'OpenJS.NodeJS.LTS' @() }
  else { Falla 'Sin Node.js no se puede compilar. Instálalo desde https://nodejs.org y vuelve a ejecutar el script.' }
  if (-not (Existe 'node')) { Falla 'Node.js se instaló, pero esta ventana no lo ve. Cierra PowerShell, ábrelo de nuevo y vuelve a ejecutar el script.' }
  Ok ("Node.js " + (& node --version))
}

# Herramientas de C++ de Microsoft (las necesita Rust para compilar en Windows)
if (TieneCpp) { Ok 'Herramientas de C++ de Microsoft (Build Tools)' }
else {
  Aviso 'Faltan las herramientas de C++ de Microsoft («Desarrollo para el escritorio con C++»).'
  Aviso 'Son gratis, pero pesan varios GB y Windows te pedirá permiso de administrador.'
  if (Preguntar '¿Las instalo con winget?') {
    InstalarConWinget 'Microsoft.VisualStudio.2022.BuildTools' @('--override', '--wait --passive --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended')
  } else {
    Falla 'Instálalas desde https://visualstudio.microsoft.com/visual-cpp-build-tools/ marcando «Desarrollo para el escritorio con C++» y vuelve a ejecutar el script.'
  }
  if (-not (TieneCpp)) { Falla 'Las herramientas de C++ no quedaron instaladas. Abre «Visual Studio Installer», marca «Desarrollo para el escritorio con C++» y vuelve a ejecutar el script.' }
  Ok 'Herramientas de C++ instaladas'
}

# Rust (con la cadena MSVC)
if (-not (Existe 'cargo')) {
  if (Preguntar 'Falta Rust. ¿Lo instalo con winget (rustup)?') { InstalarConWinget 'Rustlang.Rustup' @() }
  else { Falla 'Sin Rust no se puede compilar. Instálalo desde https://rustup.rs y vuelve a ejecutar el script.' }
  if (Existe 'rustup') { & rustup default stable-msvc }
  if (-not (Existe 'cargo')) { Falla 'Rust se instaló, pero esta ventana no lo ve. Cierra PowerShell, ábrelo de nuevo y vuelve a ejecutar el script.' }
}
if (Existe 'rustup') {
  $cadena = (cmd.exe /c 'rustup show active-toolchain 2>nul') -join ' '
  if ($cadena -notmatch 'msvc') {
    Aviso "Rust usa «$cadena»; Tauri necesita la versión MSVC."
    & rustup default stable-msvc
    if ($LASTEXITCODE -ne 0) { Falla 'No pude cambiar Rust a stable-msvc. Ejecuta «rustup default stable-msvc» a mano.' }
  }
}
Ok ((& cargo --version) -join ' ')

# ---------- 2. Código ----------
Paso 'Preparando el código'
$raiz = $null
if ($PSScriptRoot) {
  $candidato = Split-Path $PSScriptRoot -Parent
  if (Test-Path (Join-Path $candidato 'src-tauri\tauri.conf.json')) { $raiz = $candidato }
}
if ($raiz) {
  Ok "Uso el código de esta carpeta: $raiz"
} else {
  $fuentes = Join-Path $Trabajo 'codigo'
  $zip = Join-Path $Trabajo 'codigo.zip'
  New-Item -ItemType Directory -Force -Path $Trabajo | Out-Null
  if (Test-Path $fuentes) { Remove-Item -Recurse -Force $fuentes }
  $url = "https://github.com/$Repo/archive/refs/heads/$Rama.zip"
  Write-Host "    Descargando $url"
  try { Invoke-WebRequest -Uri $url -OutFile $zip -UseBasicParsing }
  catch { Falla "No pude descargar el código de la rama «$Rama». ¿Existe esa rama? Detalle: $($_.Exception.Message)" }
  Expand-Archive -Path $zip -DestinationPath $fuentes -Force
  Remove-Item -Force $zip
  $raiz = (Get-ChildItem -Path $fuentes -Directory | Select-Object -First 1).FullName
  if (-not $raiz -or -not (Test-Path (Join-Path $raiz 'src-tauri\tauri.conf.json'))) { Falla 'El código descargado no tiene la forma esperada.' }
  # Lo compilado se guarda fuera del código para reutilizarlo en la próxima ejecución.
  $env:CARGO_TARGET_DIR = Join-Path $Trabajo 'target'
  Ok "Código de la rama «$Rama» listo"
}

$version = (Get-Content (Join-Path $raiz 'package.json') -Raw | ConvertFrom-Json).version
Ok "Versión $version"

# ---------- 3. Compilar ----------
Push-Location $raiz
try {
  Paso 'Instalando dependencias de npm'
  if (Test-Path 'package-lock.json') { & npm.cmd ci --no-audit --no-fund } else { & npm.cmd install --no-audit --no-fund }
  if ($LASTEXITCODE -ne 0) { Falla 'npm no pudo instalar las dependencias.' }

  Paso 'Compilando el instalador (la primera vez tarda bastante)'
  $inicio = Get-Date
  & npx.cmd --no-install tauri build --bundles nsis
  if ($LASTEXITCODE -ne 0) { Falla 'La compilación falló. Revisa el mensaje de arriba.' }
  $minutos = [math]::Round(((Get-Date) - $inicio).TotalMinutes, 1)
  Ok "Compilado en $minutos min"
} finally {
  Pop-Location
}

# ---------- 4. Copiar el setup ----------
Paso 'Copiando el setup'
$carpetas = @()
if ($env:CARGO_TARGET_DIR) { $carpetas += (Join-Path $env:CARGO_TARGET_DIR 'release\bundle\nsis') }
$carpetas += (Join-Path $raiz 'src-tauri\target\release\bundle\nsis')
$setup = $null
foreach ($c in $carpetas) {
  if (Test-Path $c) {
    $setup = Get-ChildItem -Path $c -Filter "*$version*-setup.exe" | Sort-Object LastWriteTime -Descending | Select-Object -First 1
    if ($setup) { break }
  }
}
if (-not $setup) { Falla "No encontré el setup compilado en: $($carpetas -join ' | ')" }

New-Item -ItemType Directory -Force -Path $Destino | Out-Null
# Un solo archivo, con la versión en el nombre (las versiones anteriores se conservan).
$final = Join-Path $Destino "Text-to-Tile-$version-setup.exe"
Copy-Item $setup.FullName $final -Force
Ok $final

Write-Host ''
Write-Host "  Listo: Text to Tile $version" -ForegroundColor Green
Write-Host "  El setup está en: $Destino"
Write-Host '  Como el instalador no está firmado, Windows puede mostrar «Windows protegió tu PC»:'
Write-Host '  pulsa «Más información» y luego «Ejecutar de todas formas».' -ForegroundColor DarkGray
Write-Host ''
Start-Process explorer.exe $Destino
