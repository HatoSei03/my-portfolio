@echo off
rem Local preview for Windows. Double-click it, or run "dev.cmd" in the project folder.
rem It puts the Node.js installed by the nodejs.org installer first in PATH for this window only,
rem so an older Node (for example one that came with Anaconda) cannot be picked up by mistake.
if exist "%ProgramFiles%\nodejs\node.exe" set "PATH=%ProgramFiles%\nodejs;%PATH%"
if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install the LTS version from https://nodejs.org, then run this again.
  pause
  exit /b 1
)
for /f "delims=" %%v in ('node -p "process.versions.node"') do set NODEV=%%v
echo Using Node.js %NODEV% from:
where node
node -e "const [a,b,c]=process.versions.node.split('.').map(Number); const ok = a>=22 || (a===20 && b>=3) || (a===18 && (b>20 || (b===20 && c>=8))); process.exit(ok?0:1)"
if errorlevel 1 (
  echo.
  echo This Node.js is too old for Astro 5. Install Node 22 LTS from https://nodejs.org and run this again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing packages, first time only...
  call npm install
)
start "" http://localhost:4321/
call npm run dev
pause
