# Decisiones técnicas

- Modo claro/oscuro con `next-themes` (clase `.dark`) y tokens en `src/index.css`; no usar colores fijos en componentes, porque rompen uno de los dos modos.
- El catálogo de vehículos es una copia estática filtrada de VehiclesDB, generada con `scripts/build-vehicle-catalog.py` y cargada aparte; así las motos se excluyen en origen y el buscador no depende de un servicio externo.
