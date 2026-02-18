# ==== Linux Script ====

# Prisma Studio
gnome-terminal -- bash -c "cd $(pwd)/backend && npx prisma studio; exec bash"

# Backend
gnome-terminal -- bash -c "cd $(pwd)/backend && npm run start:dev; exec bash"

# Frontend
gnome-terminal -- bash -c "cd $(pwd)/frontend && npm run dev; exec bash"

# Abrir URLs en navegador
xdg-open "http://localhost:3000/notes"
xdg-open "http://localhost:5173/"

echo "Todos los servicios se han iniciado y las URLs se abrieron en el navegador."
