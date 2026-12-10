# Decisiones Técnicas

## 1. Filtrado server-side vs API nativa

**Decisión**: Filtrar propiedades post-fetch en el servidor de Next.js.

**Motivo**: La API de Tokko no filtra correctamente por `operation_type` y retorna 400 para `order_by`. Es más confiable descargar todo y filtrar/ordenar en Node.

**Trade-off**: Mayor uso de memoria en build/request, pero el inventario es pequeño (~171 props).

## 2. overflow-x-hidden en HeroSection

**Decisión**: Cambiar `overflow-hidden` a `overflow-x-hidden` en el hero.

**Motivo**: Los dropdowns del HeroSearch (tipo de propiedad, autocomplete de barrio) se cortaban detrás del video background. `overflow-hidden` los clippeaba.

**Trade-off**: El contenido puede desbordar verticalmente, pero el hero usa `h-[100svh]` así que no hay contenido extra.

## 3. Propiedades similares con scoring

**Decisión**: Sistema de scoring ponderado (operación obligatoria + zona×3 + tipo×2 + precio±30%×2).

**Motivo**: El sistema anterior (filtro por zona OR tipo) mostraba propiedades de venta junto a alquileres en USD 133, rompiendo la coherencia.

**Trade-off**: Requiere descargar todas las propiedades para scoring (2 batches). Cacheado en ISR.

## 4. Design system components vs inline JSX

**Decisión**: Crear componentes reutilizables (SectionHeader, NumberedSteps, FeatureCard, StatsCounter).

**Motivo**: Las 5 páginas institucionales repetían patrones visuales (labels, títulos serif, cards con hover). Los componentes garantizan coherencia con el home.

**Trade-off**: Menor flexibilidad por caso individual, pero mucho más mantenible.

## 5. Motion tokens centralizados

**Decisión**: `lib/motion.ts` como fuente única de easing, duraciones y stagger values.

**Motivo**: Easing `[0.22, 1, 0.36, 1]` repetido en 15+ archivos. Centralizar evita inconsistencias.

## 6. Cliengo via next/script

**Decisión**: Usar `<Script src="..." strategy="afterInteractive" />` en lugar de dangerouslySetInnerHTML.

**Motivo**: dangerouslySetInnerHTML no funciona de manera confiable con App Router de Next.js. El script se ejecutaba en SSR pero no re-ejecutaba en navegación client-side.

## 7. Tailwind static classes

**Decisión**: Usar clases fijas (`lg:grid-cols-4`) en StatsCounter en vez de dinámicas (`lg:grid-cols-${n}`).

**Motivo**: Tailwind JIT no detecta clases construidas dinámicamente con template literals. El CSS nunca se genera.

## 8. Encabezados interiores en "velo oscuro"

**Fecha**: 9-dic-2026. **Pedido por**: Guillermo (campaña de ChatGPT Ads a `/tasar`). **Aprobado por**: Gastón y Guillermo, opción D entre cuatro (A velo claro, B foto suave, C oscuro, D velo oscuro). Capturas de las opciones en `docs/propuestas-encabezado/`.

**Decisión**: Los encabezados de las páginas interiores (`PageHero`: Quiero vender, Contacto, Inversores, Emprendimientos, Propiedades; y `TasarHero`) pasan de texto gris sobre la foto de Palermo lavada a: fondo azul noche del home (`#0f1923`) sólido detrás del texto, que se abre hacia la foto a color a la derecha. Texto blanco. En celular y tablet (menos de 1024 px) el velo es parejo porque el texto ocupa casi todo el ancho. Las clases viven en `lib/hero.ts`.

**Motivo**: La bajada medía 3,25:1 de contraste en su peor punto y la parte en cursiva del título quedaba por debajo de 4,5:1 casi entera. Con el velo oscuro la bajada queda en ≈9:1 y la cursiva en ≈7-8:1. El azul es el mismo del hero del home, así que la web gana coherencia en vez de sumar un color nuevo.

**Trade-off**: Las páginas interiores dejan de abrir en tono claro. La navbar sigue clara (crema) en las interiores, sobre el encabezado oscuro.

## 9. Mensaje de WhatsApp propio en /tasar

**Fecha**: 9-dic-2026. **Pedido por**: Guillermo.

**Decisión**: En `/tasar` el botón flotante (compu) y la barra de celular abren WhatsApp con "Hola, me interesa tasar mi propiedad". En el resto de la web el mensaje general es "Hola, me comunico desde la web de Lexinton Propiedades.". Configuración en `lib/whatsapp.ts` (`PAGE_MESSAGES`).

**Motivo**: `/tasar` es la página de destino de la campaña de ChatGPT Ads; el mensaje distinto permite reconocer en WhatsApp los contactos que vienen de ahí. El link del anuncio lleva `?utm_source=chatgpt` (lo pone Guillermo).

## 10. Burbuja de Cliengo por encima de la barra de celular

**Fecha**: 9-dic-2026.

**Decisión**: En celular (< 640 px) la burbuja de Cliengo (`#chatIframe.collapsed-height`) y su saludo (`#popupIframe`) se suben 52 px con CSS en `app/globals.css`, para que no tapen el botón "Tasar inmueble" de la barra fija (`MobileSticky`). Con el chat abierto no se toca nada (ocupa la pantalla). En compu queda la posición de Cliengo.

**Motivo**: En `/tasar`, la página de la campaña, la burbuja tapaba la mitad del botón principal en celular.

**Trade-off**: Depende de los ids y clases que hoy usa Cliengo (`chatIframe`, `popupIframe`, `collapsed-height`) y de su `bottom` inline (0 y 85 px). Si Cliengo los cambia, la burbuja vuelve a su lugar original (no se rompe nada, solo vuelve a tapar). La carga del script no se tocó.

## 11. Portada (home) en "lateral"

**Fecha**: 10-dic-2026. **Aprobado por**: Gastón, opción C entre cuatro (A foco suave, B texto abajo, C lateral, D velo parejo). Capturas en `docs/propuestas-portada/`.

**Decisión**: El hero del home sigue con la foto de Palermo a color y texto blanco (pedidos del cliente), pero con azul noche (`#0f1923`) a la izquierda detrás del texto que se abre hacia la foto a la derecha, igual que los encabezados interiores (§8). Texto y buscador alineados a la izquierda. Velo superior para que el menú transparente se lea. Debajo de 1024 px el velo es parejo (75 %). Se sacaron las sombras negras del texto.

**Motivo**: Sin velo, el 58 % del menú y el 26 % de la bajada quedaban por debajo de 4,5:1 de contraste; el texto se sostenía con una sombra negra fuerte que lo ensuciaba. Con la opción C la mediana es ≈15:1 en el menú y ≈14:1 en la bajada, y la portada queda coherente con el resto de las páginas.

**Trade-off**: La mitad izquierda de la foto queda oscurecida en compu, y toda la foto en celular.
