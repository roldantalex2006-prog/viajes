# Usa la imagen oficial de Nginx
FROM nginx:alpine

# Copia los archivos del sitio web al directorio de Nginx
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY action.js /usr/share/nginx/html/

# Expone el puerto 80
EXPOSE 80

# Comando para iniciar Nginx
CMD ["nginx", "-g", "daemon off;"]