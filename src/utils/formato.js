const formatoNumero = new Intl.NumberFormat("es-CL", {
    maximumFractionDigits: 0,
});

export function formatearPrecio(precio, moneda = "CLP") {
    return `${moneda} ${formatoNumero.format(Number(precio))}`;
}

export function formatearFecha(fecha) {
    if (!fecha) {
        return "Fecha no disponible";
    }

    const [anio, mes, dia] = String(fecha)
        .slice(0, 10)
        .split("-")
        .map(Number);

    if (!anio || !mes || !dia) {
        return String(fecha);
    }

    const fechaUTC = new Date(Date.UTC(anio, mes - 1, dia));

    return new Intl.DateTimeFormat("es-CL", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    }).format(fechaUTC);
}