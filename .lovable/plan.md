# Rediseño con retícula de 8 px y esquinas concéntricas

## Objetivo
Aplicar las dos reglas a toda la página visible de Repuestos El Universo, incluidos el buscador, sus estados, los menús desplegables y la navegación móvil. Mantener los colores, tipografías, logos, textos, orden de secciones y funcionamiento de WhatsApp.

## Situación comprobada
- Hay espacios de 4, 6, 12, 14 y 20 px en botones, etiquetas, tarjetas, preguntas frecuentes y menús. Conviven con espacios que ya cumplen la retícula.
- Las esquinas actuales usan radios independientes. Por ejemplo, las pestañas del buscador tienen un espacio interior de 4 px y radios que no se calculan a partir de ese espacio.
- La página ya tiene modos claro y oscuro, categorías con elección de contacto y un buscador con edición y reinicio de solicitudes; esas funciones se conservarán.

## Cambios en orden

### 1. Unificar los espacios
- Usar 0, 8, 16, 24, 32, 40, 48, 64, 80, 96, 112 y 128 px para márgenes, espacios interiores y separación entre elementos.
- Ajustar las separaciones pequeñas entre iconos y textos a 8 px; entre etiquetas y campos a 8 px; entre campos a 16 px.
- Usar 16 px dentro de tarjetas compactas en móvil y 24 o 32 px en superficies amplias, según el espacio disponible.
- Mantener las separaciones actuales que ya cumplen la regla.
- Alinear también las alturas explícitas de controles con la retícula: campos de 48 px y botones compactos de al menos 40 px. No forzar el ancho natural del texto ni de los logos.

### 2. Calcular las esquinas anidadas
- Definir el radio exterior y el espacio de cada conjunto; derivar el radio interior en lugar de elegirlo por separado.
- Aplicar la relación **radio interior = radio exterior − espacio** en superficies realmente anidadas: contenedor de pestañas y pestañas, menús y opciones, y tarjetas con superficies interiores.
- Ejemplo: radio exterior de 16 px y espacio de 8 px → radio interior de 8 px.
- Cuando el espacio sea mayor o igual que el radio exterior, usar radio interior de 0 px; nunca un radio negativo. Elegir radios exteriores adecuados cuando interese conservar esquinas interiores redondeadas.
- Mantener circulares los botones flotantes. No considerar el tamaño del texto, los trazos de los iconos o el grosor de los bordes como espacios que deban medir 8 px.

### 3. Aplicar a toda la página visible
- Cabecera y menú móvil.
- Portada, buscador por vehículo y por número de parte, errores y solicitud preparada.
- Tarjetas de categorías y selector de Mauricio o Juan Carlos.
- Pasos, propuesta de valor, confianza, aliados desplegados, preguntas frecuentes, contacto y cierre.
- Botones flotantes y menús del buscador.
- No modificar las secciones de vehículos y financiamiento que están escondidas.

### 4. Verificar
- Revisar en navegador a 1280 × 1800 y a 414 × 765, en claro y oscuro, sin desbordamiento horizontal.
- Comprobar medidas calculadas de márgenes, espacios interiores y separaciones; verificar la fórmula en los conjuntos anidados identificados.
- Abrir pestañas, menús, aliados y preguntas frecuentes para comprobar sus estados visibles.
- Preparar, editar y reiniciar una solicitud y comprobar los enlaces de ambos contactos, sin enviar mensajes reales.
- Ejecutar las pruebas existentes y comprobar que no haya errores de compilación después del último cambio.

## Detalles técnicos
- Centralizar la escala de espacios y los radios derivados en los estilos del proyecto; utilizar variables para expresar la relación entre cada superficie exterior e interior.
- Actualizar las clases de los elementos de la página y los controles compartidos que usa, sin redefinir globalmente las clases de Tailwind ni alterar elementos ajenos al alcance.
- Medir el espacio entre las curvas exterior e interior incluyendo el borde cuando corresponda, para conservar la relación geométrica.
- Registrar ambas reglas como restricciones visuales permanentes.

## Criterio de aceptación
Todos los espacios explícitos de la página visible son 0 o múltiplos de 8 px. Los conjuntos con esquinas anidadas cumplen la fórmula, con límite inferior de 0 px. La marca y las funciones existentes se conservan.
