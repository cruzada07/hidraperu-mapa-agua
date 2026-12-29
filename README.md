# HidraPerú: El Mapa del Agua Embotellada en el Perú 💧

Aplicación web interactiva, responsiva y educativa que analiza el mercado del agua embotellada en el Perú: participación de mercado, diferencias entre aguas minerales y purificadas, comparador cara a cara, calculadora de hidratación/gasto mensual, mapa de origen por regiones y glosario científico.

## ✨ Funcionalidades principales

- **Diseño acuático con *glassmorphism* y Modo Oscuro por defecto:** Carga automáticamente en **Modo Oscuro** para nuevos visitantes (con botón en el navbar para alternar a **Modo Claro**, guardado en `localStorage`), efecto *ripple* (onda expansiva) al hacer clic y barra superior de progreso de lectura.
- **Física de burbujas interactivas con el mouse (`requestAnimationFrame`):** Burbujas ambientales en el Hero con repulsión y turbulencia suave al acercar el cursor, además de una estela efímera de microburbujas (60 FPS, `pointer-events: none` y contraste optimizado tanto en Modo Oscuro como en Modo Claro).
- **Efectos de sonido nativos (Web Audio API):** Síntesis orgánica de sonidos de gota de agua y burbujeo sin archivos `.mp3` externos, con botón obligatorio de **Activar / Silenciar** en la barra superior.
- **Ranking interactivo de mercado:** Gráfico de barras horizontal animado con contadores desde `0` para las Top 5 marcas en Perú (Cielo, San Luis, San Mateo, San Carlos y Loa) más distribución acumulada.
- **Filtros por tipo de agua:** Tarjetas filtrables entre **Agua Mineral Natural** (San Mateo) y **Agua Purificada / De Mesa** (Cielo, San Luis, San Carlos y Loa) con datos de origen, beneficios y curiosidades.
- **Comparador Cara a Cara (Versus):** Enfrenta dos marcas lado a lado comparando pH, minerales (calcio, sodio, magnesio), precio referencial (`S/` por 625 ml), compromiso ecológico y veredicto `"Ideal para..."`.
- **Calculadora de hidratación y gasto mensual:** Calcula litros recomendados al día según peso y nivel de actividad física, equivalencia en botellas de 625 ml / bidones de 7L y 20L, y ahorro estimado en soles.
- **Mapa interactivo de origen y consumo regional:** Explora los polos hídricos de Perú (Huarochirí, Lima/Huachipa, Huaura, Trujillo y Arequipa) y la distribución de consumo entre Lima Metropolitana y provincias.
- **Glosario técnico y mitos (acordeón):** Explicaciones claras sobre ósmosis inversa, ozonización, TDS, diferencias entre categorías de agua y mitos sobre el agua alcalina.
- **Enlaces oficiales verificados:** Accesos directos a Agua Cielo / Grupo AJE, San Luis / Coca-Cola Perú, Grupo Gloria (San Mateo) e Industrias San Miguel (Agua Loa).
- **Concientización ecológica:** Bloque final con recomendaciones de consumo responsable: reciclaje de envases PET, preferencia por botellas 100% recicladas (rPET) o reutilizables y uso de bidones recargables de 20 L en casa.

## 🛠️ Tecnologías utilizadas

- **HTML5** semántico
- **CSS3** + **Tailwind CSS** (vía CDN)
- **JavaScript puro (ES6+)**
- **Web Audio API** nativa (síntesis de efectos de agua)
- **IntersectionObserver API** (animaciones *scroll reveal*, barras y contadores)
- **SVG** interactivo para mapa regional e iconografía

## 📁 Estructura del proyecto

```text
hidraperu/
├── assets/
│   └── og-preview.png # Banner de vista previa para Open Graph y Twitter Cards
├── index.html         # Estructura principal y secciones interactivas
├── styles.css         # Estilos glassmorphism, burbujas, ripple, mapa y modo oscuro
├── app.js             # Datos, audio Web Audio API, calculadoras, comparador y filtros
├── README.md          # Documentación del proyecto
└── .gitignore         # Reglas estándar para proyectos web
```

## 🚀 Cómo ejecutarlo localmente

No requiere pasos de compilación ni `node_modules`. Puedes abrir `index.html` directamente o usar un servidor local ligero:

```bash
# Con Python 3
python -m http.server 8080

# Luego abre en tu navegador:
# http://localhost:8080
```

También está listo para publicarse directamente en **GitHub Pages** desde la rama principal.

## 📌 Nota sobre los datos

Las cifras de participación de mercado, niveles de pH, minerales y precios en soles (`S/`) son aproximaciones referenciales con fines educativos y de portafolio. La calculadora de hidratación es orientativa para adultos sanos y no sustituye asesoría médica.
