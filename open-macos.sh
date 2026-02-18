# ==== macOS Script ====

# Prisma Studio
osascript -e 'tell application "Terminal"
    do script "cd \"'"$(pwd)/backend"'\" && npx prisma studio"
end tell'

# Backend
osascript -e 'tell application "Terminal"
    do script "cd \"'"$(pwd)/backend"'\" && npm run start:dev"
end tell'

# Frontend
osascript -e 'tell application "Terminal"
    do script "cd \"'"$(pwd)/frontend"'\" && npm run dev"
end tell'

# Abrir URLs en navegador
open "http://localhost:3000/notes"
open "http://localhost:5173/"

echo "Todos los servicios se han iniciado y las URLs se abrieron en el navegador."
