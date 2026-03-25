const btnCalcular = document.getElementById('calcular');
const resultado = document.getElementById('resultado');

async function movimientoscaballo(fila, columnas) {
  try {
    const movimientosCaballo = [
      [2, 1], [2, -1], [-2, 1], [-2, -1],
      [1, 2], [1, -2], [-1, 2], [-1, -2]
    ];

    const posicionesposibles = [];
    let filanumero = Number(fila);
    let columnanumero = Number(columnas);

    for (let each of movimientosCaballo) {
      const nuevafila = filanumero + each[0];
      const nuevacolumna = columnanumero + each[1];

      if (nuevafila > 0 && nuevafila < 9 && nuevacolumna > 0 && nuevacolumna < 9) {
        posicionesposibles.push([nuevafila, nuevacolumna]);
      }
    }

    resultado.innerHTML = `<div>${posicionesposibles.map(p => `[${p}]`).join(', ')}</div>`;

  } catch (err) {
    console.error('error:', err);
    resultado.textContent = 'Error al calcular los movimientos del caballo.';
  }
}

btnCalcular.addEventListener('click', () => {
  const fila = document.getElementById('fila').value;
  const columnas = document.getElementById('columna').value;
  movimientoscaballo(fila, columnas);
});