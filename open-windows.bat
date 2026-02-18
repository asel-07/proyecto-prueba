@echo off
REM ==== Windows Script ====

REM Abrir Prisma Studio
start cmd /k "cd /d %~dp0backend && npx prisma studio"

REM Abrir Backend
start cmd /k "cd /d %~dp0backend && npm run start:dev"

REM Abrir Frontend
start cmd /k "cd /d %~dp0frontend && npm run dev"

REM Abrir URLs en navegador automáticamente
start "" "http://localhost:3000/notes"
start "" "http://localhost:5173/"

echo Todos los servicios se han iniciado y las URLs se abrieron en el navegador.
pause
