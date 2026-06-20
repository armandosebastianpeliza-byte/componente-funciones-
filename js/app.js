const selectDimension = document.getElementById('select-dimension-arreglo')
const btnCargarVector = document.getElementById('btn-cargar-vector')
const btnVaciarVector = document.getElementById('btn-vaciar-vector')
const btnPresentarVector = document.getElementById('btn-presentar-vector')
const tableTbody = document.querySelector('#id-table-vector-numerico > tbody')

const btnNumeroMayor = document.getElementById('btn-numero-mayor')
const btnNumeroMenor = document.getElementById('btn-numero-menor')
const btnPromedio = document.getElementById('btn-promedio-vector')
const btnProducto = document.getElementById('btn-producto-vector')

const btnCalcularModa = document.getElementById('btn-calcular-moda')
const btnCalcularMedia = document.getElementById('btn-calcular-media')
const btnCalcularMediana = document.getElementById('btn-calcular-mediana')

const txtRespuesta = document.getElementById('id-txt-respuesta')

const NUM_MAXIMO_RANDOM = 100
let vector = []

btnCargarVector.addEventListener('click', function (e) {
    const dimension = selectDimension.value
    vector = []
    cargarVector(dimension)
    console.log(vector)
})

btnPresentarVector.addEventListener('click', function (e) {
    presentarVector()
})

btnNumeroMayor.addEventListener('click', function (e) {
    txtRespuesta.value = fnBuscarNumeroMayor() // retorna el numero mayor
})

btnNumeroMenor.addEventListener('click', function () {
    txtRespuesta.value = fnBuscarNumeroMenor()
})

btnPromedio.addEventListener('click', function () {
    txtRespuesta.value = fnCalcularPromedio()
})

btnCalcularMediana.addEventListener('click', function () {
    txtRespuesta.value = fnCalcularMediana()
})

btnCalcularModa.addEventListener('click', function () {
    txtRespuesta.value = CalcularModa()
})

function cargarVector(dimension) {
    for (let i = 0; i < dimension; i++) {
        let numero = Math.ceil(Math.random() * NUM_MAXIMO_RANDOM)
        vector[i] = numero
    }
}

function presentarVector() {
    let contador = 0
    let str = ''
    while (contador < 2) { // Ciclo principal
        str += '<tr>'
        // Ciclo secundario
        for (let i = 0; i < vector.length; i++) {
            if (contador == 0) {
                // Presentar el indice del vector
                str += '<td>' + i + '</td>'
            } else {
                // Presentar el valor del vector
                str += '<td bgcolor="#00FF00">' + vector[i] + '</td>'
            }
        }
        str += '</tr>'
        contador++
    }
    // Presentar el vector en la tabla
    tableTbody.innerHTML = str
}

function fnBuscarNumeroMayor() {
    let mayor = vector[0]
    // Implementar logica
    for (let i = 0; i < vector.length; i++) {
        if (vector[i] > mayor) {
            mayor = vector[i]
        }
    }
    return mayor
}

function fnBuscarNumeroMenor() {
    let menor = vector[0]
    for (let i = 0; i < vector.length; i++) {
        if (vector[i] < menor) {
            menor = vector[i]
        }
    }
    return menor
}

function fnCalcularPromedio() {
    let suma = 0
    const dimension = vector.length
    for (let i = 0; i < dimension; i++) {
        suma = suma + vector[i]
    }
    const promedio = parseFloat(suma / dimension)
    return promedio
}

function fnCalcularMediana() {
    let mediana = 0
    // copiar vector con for para no usar [...]
    let vectorOrdenado = []
    for (let i = 0; i < vector.length; i++) {
        vectorOrdenado[i] = vector[i]
    }

    // ordenamiento burbuja con for
    for (let i = 0; i < vectorOrdenado.length; i++) {
        for (let j = 0; j < vectorOrdenado.length - 1; j++) {
            if (vectorOrdenado[j] > vectorOrdenado[j + 1]) {
                let temp = vectorOrdenado[j]
                vectorOrdenado[j] = vectorOrdenado[j + 1]
                vectorOrdenado[j + 1] = temp
            }
        }
    }

    const dimension = vector.length
    if (dimension % 2 == 0) {
        //promedio de centro
        const indexCentral = dimension / 2
        const indexAnterior = indexCentral - 1
        mediana = (vectorOrdenado[indexCentral] + vectorOrdenado[indexAnterior]) / 2
    } else {
        // tomar centro
        const indexCentral = (dimension - 1) / 2
        mediana = vectorOrdenado[indexCentral]
    }
    return mediana
}

// ✅ ÚNICA FUNCIÓN CORREGIDA - CAMBIOS MÍNIMOS
function CalcularModa() {
    let maxRepeticiones = 0
    let modas = []

    for (let i = 0; i < vector.length; i++) {
        let repeticiones = 0
        for (let j = 0; j < vector.length; j++) {
            if (vector[i] == vector[j]) {
                repeticiones++
            }
        }
        if (repeticiones > maxRepeticiones) {
            maxRepeticiones = repeticiones
            modas = [vector[i]] // Reinicio el array con la nueva moda
        } else if (repeticiones == maxRepeticiones) {
            if (modas.includes(vector[i]) == false) { // Evito duplicados
                modas.push(vector[i])
            }
        }
    }

    if (maxRepeticiones == 1) {
        return "no hay moda"
    } else {
        return modas // ✅ Cambié esto: era "return moda" y no existía
    }
}