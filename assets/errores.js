/* Error común por unidad (se muestra dentro de la ficha de repaso). */
window.ERRORES={
"6|mat|Lógica y conjuntos": [
"Creer que A ∪ B repite los elementos comunes.",
"En la unión cada elemento se escribe una sola vez: {1, 2, 3} ∪ {2, 3, 4} = {1, 2, 3, 4}."
],
"6|mat|Sistemas de numeración": [
"Leer el valor de una cifra sin fijarse en su posición.",
"Cada posición vale una potencia de 10: en 305, el 3 vale 300, no 3."
],
"6|mat|Números naturales": [
"Hacer las operaciones de izquierda a derecha sin respetar la jerarquía.",
"Primero paréntesis, luego multiplicación y división, y al final suma y resta: 2 + 3 × 4 = 14, no 20."
],
"6|mat|Potenciación y radicación": [
"Pensar que 3² = 3 × 2.",
"3² = 3 × 3 = 9. El exponente dice cuántas veces se repite la base."
],
"6|mat|Teoría de números": [
"Confundir MCD con mcm.",
"El MCD es el mayor divisor común (sirve para repartir); el mcm es el menor múltiplo común (sirve para coincidir)."
],
"6|mat|Fraccionarios": [
"Sumar numeradores y denominadores: 1/2 + 1/3 = 2/5.",
"Primero se busca un denominador común: 1/2 + 1/3 = 3/6 + 2/6 = 5/6."
],
"6|mat|Operaciones con fracciones": [
"Dividir fracciones dividiendo numeradores entre sí sin invertir.",
"Se multiplica por la fracción invertida: 2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6."
],
"6|mat|Decimales": [
"Alinear los números por la derecha al sumar decimales.",
"Se alinean las comas: 2,5 + 0,75 = 3,25, no 0,100."
],
"6|mat|Números enteros": [
"Pensar que −5 es mayor que −2 porque 5 es mayor que 2.",
"En la recta numérica, −2 está a la derecha de −5, así que −2 > −5."
],
"6|mat|Pensamiento variacional": [
"Decir que una sucesión «sube de 2 en 2» sin comprobar todos los pasos.",
"Se calcula la diferencia entre cada par de términos consecutivos y debe ser siempre la misma."
],
"6|est|Conceptos básicos": [
"Llamar «población» a la muestra que se encuesta.",
"La población es todo el grupo de interés; la muestra es la parte que realmente se observa."
],
"6|est|Recolección y tabulación": [
"Contar mal al tabular y no verificar el total.",
"La suma de las frecuencias debe ser igual al número de datos recolectados."
],
"6|est|Gráficos": [
"Empezar el eje de las barras en un valor distinto de cero.",
"Las barras se comparan por su altura; el eje debe empezar en 0 para no exagerar diferencias."
],
"6|est|Tendencia central": [
"Calcular la media sin dividir entre la cantidad de datos.",
"Media = suma de los datos ÷ cantidad de datos."
],
"6|est|El azar": [
"Creer que tras varias caras seguidas «ya toca» sello.",
"Cada lanzamiento es independiente: la moneda no recuerda lo anterior."
],
"7|mat|Números enteros": [
"Sumar los signos como si fueran números: −3 + 5 = −8.",
"Con signos distintos se restan los valores y se conserva el signo del mayor: −3 + 5 = 2."
],
"7|mat|Operaciones con enteros": [
"Pensar que menos por menos da menos.",
"Signos iguales dan producto positivo: (−3)(−4) = 12."
],
"7|mat|Potenciación y radicación": [
"Creer que (−2)² = −4.",
"(−2)² = (−2)(−2) = 4. Distinto de −2² = −4, donde el signo no entra en la potencia."
],
"7|mat|Potenciación y radicación de racionales": [
"Elevar solo el numerador: (2/3)² = 4/3.",
"Se eleva todo: (2/3)² = 4/9."
],
"7|mat|Razones y proporciones": [
"Comparar partes con el todo sin darse cuenta: «3 de 5» no es la razón 3 : 5 entre partes.",
"Una razón compara dos cantidades; si hay 3 niñas y 2 niños, niñas : niños = 3 : 2."
],
"7|mat|Proporcionalidad": [
"Usar proporcionalidad directa cuando es inversa.",
"Si al aumentar una magnitud la otra disminuye (obreros y días), es inversa: el producto se mantiene."
],
"7|mat|Aplicaciones": [
"Calcular un aumento del 20 % como si fuera 20 pesos.",
"Aumentar 20 % es multiplicar por 1,2."
],
"7|mat|Lenguaje algebraico": [
"Escribir «el doble de x más 3» como 2(x + 3).",
"Es 2x + 3. El paréntesis cambia el significado."
],
"7|est|Distribución de frecuencias": [
"Confundir frecuencia absoluta con relativa.",
"La absoluta cuenta los datos; la relativa es la absoluta ÷ el total."
],
"7|est|Gráficos estadísticos": [
"Hacer un circular cuyas partes no suman 360°.",
"Cada ángulo es 360° × frecuencia relativa y todos deben sumar 360°."
],
"7|est|Tendencia central": [
"Calcular la mediana sin ordenar los datos.",
"Primero se ordenan de menor a mayor y luego se toma el dato central."
],
"7|est|Dispersión y rango": [
"Dar el rango como un dato en vez de una resta.",
"Rango = mayor − menor."
],
"7|est|Probabilidad básica": [
"Dar una probabilidad mayor que 1 o negativa.",
"Toda probabilidad está entre 0 y 1. Si da otro valor, hay un error."
],
"8|mat|Números irracionales": [
"Creer que 3,14 es exactamente π.",
"3,14 es solo una aproximación; π tiene infinitas cifras decimales sin patrón."
],
"8|mat|Números reales": [
"Pensar que todo número con raíz es irracional.",
"√9 = 3 es racional. Solo es irracional la raíz de un número que no es cuadrado perfecto."
],
"8|mat|Potenciación y radicación": [
"Sumar los exponentes al sumar potencias: x² + x³ = x⁵.",
"Solo se suman exponentes al multiplicar con igual base: x² · x³ = x⁵."
],
"8|mat|Lenguaje algebraico": [
"Sumar términos que no son semejantes: 2x + 3y = 5xy.",
"Solo se reducen términos con la misma parte literal."
],
"8|mat|Polinomios": [
"Confundir el grado con el coeficiente: 5x³ tiene grado 5.",
"El grado es el mayor exponente: 5x³ es de grado 3."
],
"8|mat|Operaciones con polinomios": [
"Olvidar cambiar los signos al restar un polinomio.",
"−(x − 3) = −x + 3: el signo menos afecta a todos los términos del paréntesis."
],
"8|mat|Productos y cocientes notables": [
"Creer que (a + b)² = a² + b².",
"(a + b)² = a² + 2ab + b². Falta el doble producto."
],
"8|mat|Factorización": [
"Creer que x² + 9 = (x + 3)².",
"Una suma de cuadrados no se factoriza así; la diferencia sí: x² − 9 = (x + 3)(x − 3)."
],
"8|mat|Fracciones algebraicas": [
"Cancelar términos en vez de factores: (x + 2)/2 = x + 1.",
"Solo se cancelan factores: (x + 2)/2 no se simplifica."
],
"8|mat|Ecuaciones e inecuaciones lineales": [
"No invertir el signo al multiplicar o dividir una inecuación por un negativo.",
"−2x > 6 ⇒ x < −3. El sentido de la desigualdad cambia."
],
"8|mat|Introducción a la función lineal": [
"Confundir la pendiente con el intercepto en y = mx + b.",
"m es la pendiente (inclinación) y b el punto donde la recta corta el eje y."
],
"8|est|Tablas agrupadas": [
"Intervalos que se traslapan o dejan huecos.",
"Los intervalos deben cubrir todos los datos sin repetirse, y todos del mismo ancho."
],
"8|est|Gráficos agrupados": [
"Dejar espacios entre las barras de un histograma.",
"En un histograma las barras van pegadas porque los intervalos son continuos."
],
"8|est|Tendencia central agrupada": [
"Usar el extremo del intervalo en vez de la marca de clase.",
"Se usa el punto medio (marca de clase) de cada intervalo."
],
"8|est|Cuartiles": [
"Pensar que Q2 es la media.",
"Q2 es la mediana. La media puede ser distinta."
],
"8|est|Técnicas de conteo": [
"Usar permutaciones cuando el orden no importa.",
"Si el orden no importa (un comité) se usan combinaciones; si importa (un podio), permutaciones."
],
"8|est|Eventos compuestos": [
"Sumar probabilidades de eventos independientes que deben ocurrir juntos.",
"Para «A y B» independientes se multiplica: P(A y B) = P(A)·P(B)."
],
"9|mat|Números reales": [
"Creer que entre dos números reales no hay más.",
"Entre dos reales distintos siempre hay infinitos reales."
],
"9|mat|Potenciación, radicación y notación científica": [
"Escribir 0,0004 como 4 × 10⁴.",
"Es 4 × 10⁻⁴: la coma se mueve a la derecha, así que el exponente es negativo."
],
"9|mat|Polinomios y fracciones algebraicas": [
"Olvidar la condición de que el denominador no sea cero.",
"Se debe indicar para qué valores de x la fracción no está definida."
],
"9|mat|Factorización (10 casos)": [
"Sacar factor común solo de un término.",
"El factor común debe estar en todos los términos: 6x² + 9x = 3x(2x + 3)."
],
"9|mat|Función lineal": [
"Confundir función lineal con función afín.",
"f(x) = mx pasa por el origen; f(x) = mx + b corta el eje y en b."
],
"9|mat|Gráfica de la función lineal": [
"Unir dos puntos sin comprobar que sean correctos.",
"Se evalúan al menos dos puntos y se verifica con un tercero."
],
"9|mat|Sistemas de ecuaciones: métodos y 3×3": [
"Reemplazar la solución en una sola ecuación.",
"La solución debe cumplir todas las ecuaciones del sistema."
],
"9|mat|Determinantes: sistemas 2×2 y 3×3 (Cramer)": [
"Cambiar el orden en ad − bc.",
"El determinante de [a b; c d] es a·d − b·c, en ese orden."
],
"9|mat|Aplicaciones de los sistemas 2×2": [
"Plantear dos ecuaciones que son la misma.",
"Cada ecuación debe expresar una condición distinta del problema."
],
"9|mat|Ecuaciones cuadráticas": [
"Dar una sola solución al despejar x² = 9.",
"x = 3 o x = −3. Hay dos soluciones."
],
"9|mat|Función cuadrática": [
"Creer que el vértice siempre es el punto más alto.",
"Si a > 0 abre hacia arriba y el vértice es el mínimo; si a < 0, es el máximo."
],
"9|mat|Números complejos": [
"Pensar que i² = 1.",
"i² = −1 por definición de la unidad imaginaria."
],
"9|mat|Logaritmos y funciones exponencial y logarítmica": [
"Creer que log(a + b) = log a + log b.",
"El logaritmo convierte productos en sumas: log(a·b) = log a + log b."
],
"9|mat|Sucesiones y progresiones": [
"Confundir la razón con la diferencia.",
"La diferencia se suma (aritmética); la razón se multiplica (geométrica)."
],
"9|est|Cuantiles": [
"Calcular cuantiles sin ordenar los datos.",
"Siempre se ordenan primero de menor a mayor."
],
"9|est|Diagramas de caja": [
"Creer que cada cuarto de la caja tiene la misma longitud.",
"Cada tramo tiene el 25 % de los datos, pero su longitud puede ser distinta."
],
"9|est|Dispersión": [
"Interpretar la desviación sin considerar las unidades.",
"La desviación está en las mismas unidades de los datos."
],
"9|est|Conteo": [
"Contar casos repetidos cuando el problema los prohíbe.",
"Si no hay repetición, cada elección reduce las opciones: 5 × 4 × 3."
],
"9|est|Probabilidad compuesta": [
"Usar probabilidad con reemplazo cuando no se devuelve.",
"Sin reemplazo cambia el total en el segundo paso: 3/10 × 2/9."
],
"10|mat|Ángulos, radianes y círculo unitario": [
"Calcular con la calculadora en el modo equivocado (grados o radianes).",
"Antes de calcular, comprueba el modo: sen 30° ≠ sen 30 rad."
],
"10|mat|Teorema de Pitágoras y aplicaciones": [
"Aplicar Pitágoras a un triángulo que no es rectángulo.",
"Solo funciona con ángulo recto. La hipotenusa es el lado más largo."
],
"10|mat|Razones trigonométricas": [
"Confundir cateto opuesto con adyacente.",
"Se identifican respecto al ángulo que se está usando; cambian si cambias de ángulo."
],
"10|mat|Funciones trigonométricas y gráficas": [
"Confundir amplitud con periodo.",
"En y = A sen(Bx), la amplitud es el valor absoluto de A y el periodo es 2π/B."
],
"10|mat|Funciones trigonométricas inversas": [
"Pensar que sen⁻¹(x) es 1/sen(x).",
"sen⁻¹ es la función inversa (arcoseno), no el recíproco."
],
"10|mat|Identidades trigonométricas básicas": [
"Escribir sen²x + cos²x = sen x + cos x.",
"La identidad es sen²x + cos²x = 1."
],
"10|mat|Suma, resta y ángulo doble": [
"Creer que sen(a + b) = sen a + sen b.",
"sen(a + b) = sen a cos b + cos a sen b."
],
"10|mat|Ecuaciones trigonométricas": [
"Dar una sola solución cuando hay varias en el intervalo.",
"Se buscan todas las soluciones en el intervalo, usando los cuadrantes donde la función tiene ese signo."
],
"10|mat|Teorema del seno y del coseno": [
"Usar el seno cuando faltan datos para aplicarlo.",
"Seno: dos ángulos y un lado, o lado-lado-ángulo opuesto. Coseno: tres lados o dos lados y el ángulo entre ellos."
],
"10|mat|Aplicaciones de la trigonometría": [
"Mezclar ángulo de elevación con el de depresión.",
"El de elevación se mide hacia arriba desde la horizontal; el de depresión, hacia abajo."
],
"10|mat|Vectores en el plano": [
"Sumar los módulos en vez de las componentes.",
"(a, b) + (c, d) = (a + c, b + d); el módulo del resultado no suele ser la suma de módulos."
],
"10|est|Estadística bivariada": [
"Graficar los pares de datos en el orden equivocado.",
"En el diagrama de dispersión la variable explicativa va en x y la respuesta en y."
],
"10|est|Dispersión y correlación": [
"Pensar que correlación alta implica causa.",
"La correlación mide asociación; no prueba que una variable cause la otra."
],
"10|est|Regresión": [
"Extrapolar la recta muy lejos de los datos.",
"La recta solo es confiable dentro (o cerca) del rango observado."
],
"10|est|Forma y asimetría": [
"Decir que una distribución es «sesgada a la derecha» porque la mayoría está a la derecha.",
"Sesgo a la derecha significa cola larga a la derecha, con la mayoría de datos a la izquierda."
],
"10|est|Probabilidad condicional": [
"Confundir P(A∣B) con P(B∣A).",
"Son distintas: P(A∣B) = P(A y B)/P(B). Cambia el espacio muestral."
],
"10|est|Variables aleatorias": [
"Olvidar que las probabilidades deben sumar 1.",
"Antes de calcular el valor esperado, comprueba que ΣP(x) = 1."
],
"11|mat|Números en la vida real": [
"Redondear en los pasos intermedios.",
"Se redondea solo el resultado final para no acumular error."
],
"11|mat|Del problema a la ecuación": [
"Plantear la ecuación sin definir qué representa la incógnita.",
"Empieza escribiendo: «sea x = …» con su unidad."
],
"11|mat|Sistemas de ecuaciones": [
"Dar solo el valor de x y olvidar y.",
"La solución es un par (x, y) y debe verificarse en las dos ecuaciones."
],
"11|mat|Funciones lineales": [
"Leer mal la pendiente en una gráfica con escalas distintas.",
"Se calcula con dos puntos: m = Δy ÷ Δx, usando los valores de cada eje."
],
"11|mat|Funciones cuadráticas": [
"Confundir las raíces con el vértice.",
"Las raíces son los cortes con el eje x; el vértice es el punto máximo o mínimo."
],
"11|mat|Exponencial, logaritmos y sucesiones": [
"Tomar un crecimiento del 5 % como multiplicar por 5.",
"Crecer 5 % es multiplicar por 1,05."
],
"11|mat|Geometría plana": [
"Usar la fórmula del área con medidas en unidades distintas.",
"Convierte todo a la misma unidad antes de calcular."
],
"11|mat|Geometría del espacio": [
"Confundir área lateral con área total.",
"El área total suma las bases al área lateral."
],
"11|mat|Trigonometría analítica": [
"Olvidar el signo según el cuadrante.",
"ASTC: en el I todas positivas; II seno; III tangente; IV coseno."
],
"11|mat|Gráficas y variación": [
"Interpretar el área bajo una curva de velocidad como si fuera velocidad.",
"El área bajo v(t) representa la distancia recorrida."
],
"11|mat|Finanzas y porcentajes": [
"Usar interés simple cuando es compuesto.",
"Compuesto: el interés se calcula sobre el capital más los intereses acumulados."
],
"11|mat|Razonamiento y patrones": [
"Generalizar un patrón con solo dos términos.",
"Se necesitan varios términos y una comprobación para afirmar una regla."
],
"11|est|Variables": [
"Calificar como cuantitativa una variable que solo usa números como código.",
"El número de documento o de camiseta es una etiqueta, no una cantidad."
],
"11|est|Tablas": [
"Calcular la frecuencia acumulada sin respetar el orden de las clases.",
"Se acumula de la primera clase a la última, en orden."
],
"11|est|Gráficos": [
"Usar un gráfico circular con demasiadas categorías.",
"Con más de 5 o 6 categorías es mejor un gráfico de barras."
],
"11|est|Tendencia central": [
"Usar la media con datos muy extremos.",
"Con valores atípicos conviene la mediana."
],
"11|est|Posición y dispersión": [
"Comparar desviaciones de variables con unidades distintas.",
"Para comparar se usa el coeficiente de variación (σ ÷ media)."
],
"11|est|Diagramas de caja": [
"Dar a los bigotes el significado de máximo y mínimo siempre.",
"Pueden mostrar los límites sin atípicos; los atípicos se marcan aparte."
],
"11|est|Conteo": [
"Dividir entre el factorial equivocado al calcular combinaciones.",
"C(n, k) = n! ÷ (k!(n − k)!)."
],
"11|est|Probabilidad": [
"Sumar P(A) + P(B) cuando A y B pueden ocurrir juntos.",
"P(A o B) = P(A) + P(B) − P(A y B)."
],
"11|est|Probabilidad condicional": [
"Ignorar la prevalencia en pruebas diagnósticas.",
"Para P(enfermo ∣ positivo) se usa el teorema de Bayes; no es lo mismo que la sensibilidad."
],
"11|est|Correlación": [
"Leer r = 0 como «no hay ninguna relación».",
"r mide solo relación lineal; puede existir una relación curva con r cercano a 0."
],
"6|geo|Ángulos y rectas": [
"Medir con el transportador usando la escala equivocada.",
"Alinea el cero con un lado y lee la escala que empieza en 0 en ese lado."
],
"6|geo|Triángulos y cuadriláteros": [
"Creer que todo cuadrilátero con 4 lados iguales es un cuadrado.",
"También puede ser un rombo; el cuadrado además tiene los 4 ángulos rectos."
],
"6|geo|Perímetro y área": [
"Mezclar unidades: perímetro en cm y área en cm.",
"El perímetro va en unidades (cm); el área en unidades cuadradas (cm²)."
],
"6|geo|Vistas, desarrollos y cortes": [
"Dibujar el desarrollo sin considerar qué caras se unen.",
"Imagina doblar el desarrollo: cada arista debe coincidir con otra."
],
"7|geo|Polígonos": [
"Confundir polígono regular con irregular.",
"Regular: lados y ángulos iguales. Un rectángulo no es regular."
],
"7|geo|Circunferencia y círculo": [
"Mezclar circunferencia (longitud) con círculo (superficie).",
"Longitud: 2πr. Área: πr²."
],
"7|geo|Transformaciones en el plano": [
"Reflejar sobre el eje equivocado.",
"En el eje x cambia el signo de y; en el eje y cambia el signo de x."
],
"7|geo|Homotecia, coordenadas y medidas": [
"Multiplicar solo una coordenada al ampliar.",
"Con razón k se multiplican ambas coordenadas: (x, y) → (kx, ky)."
],
"8|geo|Teorema de Pitágoras": [
"Restar cuando hay que sumar o al revés.",
"Hipotenusa: suma de cuadrados. Cateto: resta del cuadrado de la hipotenusa menos el del otro cateto."
],
"8|geo|Prismas, cilindros y pirámides": [
"Olvidar el 1/3 en el volumen de la pirámide.",
"V = (1/3) × área de la base × altura."
],
"8|geo|Congruencia de triángulos": [
"Usar ángulo-ángulo-ángulo como criterio de congruencia.",
"AAA da semejanza, no congruencia. Hacen falta lados (LLL, LAL, ALA)."
],
"8|geo|Conjeturas y paralelas": [
"Dar una conjetura por cierta tras probarla con un solo ejemplo.",
"Un ejemplo no demuestra; un contraejemplo sí refuta."
],
"9|geo|Semejanza y teorema de Tales": [
"Emparejar mal los lados correspondientes.",
"Los lados correspondientes están frente a ángulos iguales."
],
"9|geo|Trigonometría del triángulo rectángulo": [
"Usar seno cuando se tienen los catetos.",
"Con los dos catetos se usa la tangente: tan = opuesto/adyacente."
],
"9|geo|Cono y esfera": [
"Confundir la altura con la generatriz del cono.",
"La altura es perpendicular a la base; la generatriz va por la superficie lateral."
],
"9|geo|Pitágoras en el espacio y argumentación": [
"Usar solo dos dimensiones en la diagonal de una caja.",
"d = √(a² + b² + c²)."
],
"10|geo|Radianes y círculo unitario": [
"Olvidar que 180° = π rad.",
"Para pasar a radianes: grados × π ÷ 180."
],
"10|geo|Ley del seno y del coseno": [
"Olvidar el «−2ab cos C» en el teorema del coseno.",
"c² = a² + b² − 2ab cos C."
],
"10|geo|Geometría analítica": [
"Restar las coordenadas en distinto orden en la pendiente.",
"m = (y₂ − y₁)/(x₂ − x₁): mantén el mismo orden arriba y abajo."
],
"10|geo|Lugares geométricos y funciones trigonométricas": [
"Pensar que el seno de un ángulo puede ser 2.",
"El seno está entre −1 y 1."
],
"11|geo|La circunferencia": [
"Olvidar el cuadrado del radio en la ecuación.",
"(x − h)² + (y − k)² = r², no r."
],
"11|geo|Las cónicas": [
"Confundir elipse con parábola por la forma abierta.",
"La elipse es cerrada; la parábola tiene una rama abierta."
],
"11|geo|Problemas tipo Saber 11 de geometría": [
"Responder sin leer las unidades de las opciones.",
"Comprueba las unidades pedidas antes de marcar."
],
"11|geo|Cortes y cónicas trasladadas": [
"Olvidar cambiar el signo del desplazamiento en (x − h).",
"Con (x − 3) el centro está en x = +3, no −3."
],
"11|geo|Preparación Saber 11: geometría y medida": [
"Usar el perímetro cuando piden el área.",
"Subraya qué piden: longitud (perímetro) o superficie (área)."
],
"11|geo|Preparación Saber 11: trigonometría y analítica": [
"Dejar la respuesta en el modo de la calculadora equivocado.",
"Revisa grados y radianes antes del cálculo."
]
};
