function calcular() {
    const errorDiv = document.getElementById('errorLog');
    const resDiv = document.getElementById('resultado');
    errorDiv.innerText = ""; resDiv.innerHTML = "";
    
    let errores = [];
    const cliente = document.getElementById('cliente').value;
    const presupuesto = parseFloat(document.getElementById('presupuesto').value);
    
    if (!cliente) errores.push("El nombre del cliente es obligatorio.");
    if (isNaN(presupuesto) || presupuesto <= 0) errores.push("Presupuesto debe ser mayor a 0.");

    const filas = document.querySelectorAll('.canal-row');
    let totalPct = 0, canalesData = [], totalClics = 0;

    filas.forEach((fila, i) => {
        const nombre = fila.querySelector('.name').value;
        const pct = parseFloat(fila.querySelector('.pct').value);
        const cpc = parseFloat(fila.querySelector('.cpc').value);
        const n = i + 1;

        if (!nombre) errores.push(`Nombre del canal ${n} vacío.`);
        if (isNaN(pct) || pct < 0 || pct > 100) errores.push(`El % del canal ${n} debe estar entre 0 y 100.`);
        if (isNaN(cpc) || cpc <= 0) errores.push(`El CPC del canal ${n} debe ser mayor que 0.`);
        
        totalPct += pct;
        canalesData.push({ nombre, pct, cpc });
    });

    if (totalPct !== 100) errores.push(`Los porcentajes deben sumar 100% (actual: ${totalPct}%).`);

    if (errores.length > 0) {
        errorDiv.innerText = errores.join("\n");
        return;
    }

    const resultados = canalesData.map(c => {
        const monto = presupuesto * (c.pct / 100);
        const clics = monto / c.cpc;
        totalClics += clics;
        return { ...c, monto, clics };
    });

    let html = `<h3>Resultados para: ${cliente}</h3>`;
    resultados.forEach(r => {
        const pTotal = (r.clics / totalClics) * 100;
        let cat = "Canal Marginal";
        if (pTotal > 50) cat = "Canal Estrella";
        else if (pTotal >= 20) cat = "Canal Principal";
        else if (pTotal >= 10) cat = "Canal Secundario";

        const esTop = r.clics === Math.max(...resultados.map(x => x.clics));
        const montoCLP = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(r.monto);

        html += `<div class="res-row ${esTop ? 'top-canal' : ''}">
            <span>${r.nombre} (${montoCLP})</span>
            <span>${Math.round(r.clics)} clics <span class="cat">[${cat}]</span></span>
        </div>`;
    });

    html += `<p><strong>Total Clics Mensuales: ${Math.round(totalClics)}</strong></p>`;
    resDiv.innerHTML = html;
}