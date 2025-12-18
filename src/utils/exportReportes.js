import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export const exportarReportePDF = (tipo, datos, periodo = 'mensual') => {
    const doc = new jsPDF();
    const fecha = new Date().toLocaleDateString('es-ES');
    const fechaArchivo = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

    // Header
    doc.setFontSize(20);
    doc.setTextColor(59, 130, 246); // Blue
    doc.text('CondoSmart', 14, 20);

    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text(`Reporte ${tipo.charAt(0).toUpperCase() + tipo.slice(1)}`, 14, 30);

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Período: ${periodo} | Generado: ${fecha}`, 14, 38);

    // Line separator
    doc.setDrawColor(200, 200, 200);
    doc.line(14, 42, 196, 42);

    let yPosition = 50;

    if (tipo === 'financiero') {
        // KPIs
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text('Resumen Financiero', 14, yPosition);
        yPosition += 10;

        const kpis = [
            ['Concepto', 'Monto'],
            ['Ingresos (Pagos)', `$${datos.ingresos.toFixed(2)}`],
            ['Gastos (Cargos)', `$${datos.gastos.toFixed(2)}`],
            ['Saldo', `$${datos.saldo.toFixed(2)}`],
            ['Pendientes', `$${datos.pendientes.toFixed(2)}`],
        ];

        autoTable(doc, {
            startY: yPosition,
            head: [kpis[0]],
            body: kpis.slice(1),
            theme: 'striped',
            headStyles: { fillColor: [59, 130, 246] },
        });

    } else if (tipo === 'ocupacion') {
        doc.setFontSize(12);
        doc.text('Estadísticas de Ocupación', 14, yPosition);
        yPosition += 10;

        const stats = [
            ['Concepto', 'Cantidad'],
            ['Total Unidades', datos.total.toString()],
            ['Ocupadas', datos.ocupadas.toString()],
            ['Disponibles', datos.disponibles.toString()],
            ['Residentes', datos.residentes.toString()],
            ['Porcentaje Ocupación', `${datos.porcentaje}%`],
        ];

        autoTable(doc, {
            startY: yPosition,
            head: [stats[0]],
            body: stats.slice(1),
            theme: 'striped',
            headStyles: { fillColor: [16, 185, 129] },
        });

    } else if (tipo === 'mantenimiento') {
        doc.setFontSize(12);
        doc.text('Estadísticas de Mantenimiento', 14, yPosition);
        yPosition += 10;

        const stats = [
            ['Concepto', 'Cantidad'],
            ['Total Solicitudes', datos.total.toString()],
            ['Completadas', datos.completados.toString()],
            ['Pendientes', datos.pendientes.toString()],
            ['Tasa de Éxito', `${datos.porcentaje}%`],
        ];

        autoTable(doc, {
            startY: yPosition,
            head: [stats[0]],
            body: stats.slice(1),
            theme: 'striped',
            headStyles: { fillColor: [245, 158, 11] },
        });

    } else if (tipo === 'seguridad') {
        doc.setFontSize(12);
        doc.text('Estadísticas de Seguridad', 14, yPosition);
        yPosition += 10;

        const stats = [
            ['Concepto', 'Cantidad'],
            ['Accesos Registrados', datos.totalAccesos.toString()],
            ['Incidentes', datos.totalIncidentes.toString()],
            ['Resueltos', datos.resueltos.toString()],
            ['Tasa Resolución', `${datos.totalIncidentes > 0 ? ((datos.resueltos / datos.totalIncidentes) * 100).toFixed(0) : 0}%`],
        ];

        autoTable(doc, {
            startY: yPosition,
            head: [stats[0]],
            body: stats.slice(1),
            theme: 'striped',
            headStyles: { fillColor: [239, 68, 68] },
        });
    }

    // Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(
            `Página ${i} de ${pageCount}`,
            doc.internal.pageSize.getWidth() / 2,
            doc.internal.pageSize.getHeight() - 10,
            { align: 'center' }
        );
    }

    // Save
    doc.save(`reporte-${tipo}-${fechaArchivo}.pdf`);
};

export const exportarReporteExcel = (tipo, datos) => {
    // Simulación de exportar a Excel (CSV)
    let csv = '';
    const fecha = new Date().toLocaleDateString('es-ES');
    const fechaArchivo = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

    csv += `CondoSmart - Reporte ${tipo.charAt(0).toUpperCase() + tipo.slice(1)}\n`;
    csv += `Generado: ${fecha}\n\n`;

    if (tipo === 'financiero') {
        csv += 'Concepto,Monto\n';
        csv += `Ingresos,$${datos.ingresos.toFixed(2)}\n`;
        csv += `Gastos,$${datos.gastos.toFixed(2)}\n`;
        csv += `Saldo,$${datos.saldo.toFixed(2)}\n`;
        csv += `Pendientes,$${datos.pendientes.toFixed(2)}\n`;
    } else if (tipo === 'ocupacion') {
        csv += 'Concepto,Cantidad\n';
        csv += `Total Unidades,${datos.total}\n`;
        csv += `Ocupadas,${datos.ocupadas}\n`;
        csv += `Disponibles,${datos.disponibles}\n`;
        csv += `Residentes,${datos.residentes}\n`;
        csv += `Porcentaje Ocupación,${datos.porcentaje}%\n`;
    }

    // Download
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `reporte-${tipo}-${fechaArchivo}.csv`;
    link.click();
};

export const exportarReporteHTML = (tipo, datos, periodo = 'mensual') => {
    const fecha = new Date().toLocaleDateString('es-ES');
    const fechaArchivo = new Date().toISOString().split('T')[0];

    let html = `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reporte ${tipo.charAt(0).toUpperCase() + tipo.slice(1)} - CondoSmart</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 40px 20px;
            min-height: 100vh;
        }
        .container {
            max-width: 900px;
            margin: 0 auto;
            background: white;
            border-radius: 16px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
            color: white;
            padding: 40px;
            text-align: center;
        }
        .header h1 {
            font-size: 32px;
            margin-bottom: 10px;
            font-weight: 700;
        }
        .header h2 {
            font-size: 24px;
            margin-bottom: 20px;
            font-weight: 500;
            opacity: 0.9;
        }
        .header .meta {
            font-size: 14px;
            opacity: 0.8;
            margin-top: 15px;
        }
        .content {
            padding: 40px;
        }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-top: 30px;
        }
        .stat-card {
            background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
            padding: 25px;
            border-radius: 12px;
            border-left: 4px solid #3b82f6;
            transition: transform 0.2s, box-shadow 0.2s;
        }
        .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        .stat-card.success {
            border-left-color: #10b981;
        }
        .stat-card.warning {
            border-left-color: #f59e0b;
        }
        .stat-card.danger {
            border-left-color: #ef4444;
        }
        .stat-label {
            font-size: 14px;
            color: #6b7280;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 10px;
        }
        .stat-value {
            font-size: 36px;
            font-weight: 700;
            color: #1f2937;
        }
        .footer {
            background: #f9fafb;
            padding: 20px 40px;
            text-align: center;
            color: #6b7280;
            font-size: 14px;
            border-top: 1px solid #e5e7eb;
        }
        .badge {
            display: inline-block;
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            background: #dbeafe;
            color: #1e40af;
            margin-top: 10px;
        }
        @media print {
            body {
                background: white;
                padding: 0;
            }
            .container {
                box-shadow: none;
            }
            .stat-card:hover {
                transform: none;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🏢 CondoSmart</h1>
            <h2>Reporte ${tipo.charAt(0).toUpperCase() + tipo.slice(1)}</h2>
            <div class="meta">
                <div>Período: <strong>${periodo}</strong></div>
                <div>Generado: <strong>${fecha}</strong></div>
            </div>
            <span class="badge">Reporte Oficial</span>
        </div>
        
        <div class="content">
            <div class="stats-grid">
`;

    if (tipo === 'financiero') {
        html += `
                <div class="stat-card success">
                    <div class="stat-label">💰 Ingresos (Pagos)</div>
                    <div class="stat-value">$${datos.ingresos.toFixed(2)}</div>
                </div>
                <div class="stat-card danger">
                    <div class="stat-label">📉 Gastos (Cargos)</div>
                    <div class="stat-value">$${datos.gastos.toFixed(2)}</div>
                </div>
                <div class="stat-card ${datos.saldo >= 0 ? 'success' : 'danger'}">
                    <div class="stat-label">💵 Saldo</div>
                    <div class="stat-value">$${datos.saldo.toFixed(2)}</div>
                </div>
                <div class="stat-card warning">
                    <div class="stat-label">⏳ Pendientes</div>
                    <div class="stat-value">$${datos.pendientes.toFixed(2)}</div>
                </div>
`;
    } else if (tipo === 'ocupacion') {
        html += `
                <div class="stat-card">
                    <div class="stat-label">🏠 Total Unidades</div>
                    <div class="stat-value">${datos.total}</div>
                </div>
                <div class="stat-card success">
                    <div class="stat-label">✅ Ocupadas</div>
                    <div class="stat-value">${datos.ocupadas}</div>
                </div>
                <div class="stat-card warning">
                    <div class="stat-label">📭 Disponibles</div>
                    <div class="stat-value">${datos.disponibles}</div>
                </div>
                <div class="stat-card">
                    <div class="stat-label">👥 Residentes</div>
                    <div class="stat-value">${datos.residentes}</div>
                </div>
                <div class="stat-card success">
                    <div class="stat-label">📊 Ocupación</div>
                    <div class="stat-value">${datos.porcentaje}%</div>
                </div>
`;
    } else if (tipo === 'mantenimiento') {
        html += `
                <div class="stat-card">
                    <div class="stat-label">🔧 Total Solicitudes</div>
                    <div class="stat-value">${datos.total}</div>
                </div>
                <div class="stat-card success">
                    <div class="stat-label">✅ Completadas</div>
                    <div class="stat-value">${datos.completados}</div>
                </div>
                <div class="stat-card warning">
                    <div class="stat-label">⏳ Pendientes</div>
                    <div class="stat-value">${datos.pendientes}</div>
                </div>
                <div class="stat-card success">
                    <div class="stat-label">📈 Tasa de Éxito</div>
                    <div class="stat-value">${datos.porcentaje}%</div>
                </div>
`;
    } else if (tipo === 'seguridad') {
        html += `
                <div class="stat-card">
                    <div class="stat-label">🚪 Accesos Registrados</div>
                    <div class="stat-value">${datos.totalAccesos}</div>
                </div>
                <div class="stat-card warning">
                    <div class="stat-label">⚠️ Incidentes</div>
                    <div class="stat-value">${datos.totalIncidentes}</div>
                </div>
                <div class="stat-card success">
                    <div class="stat-label">✅ Resueltos</div>
                    <div class="stat-value">${datos.resueltos}</div>
                </div>
                <div class="stat-card success">
                    <div class="stat-label">📊 Tasa Resolución</div>
                    <div class="stat-value">${datos.totalIncidentes > 0 ? ((datos.resueltos / datos.totalIncidentes) * 100).toFixed(0) : 0}%</div>
                </div>
`;
    }

    html += `
            </div>
        </div>
        
        <div class="footer">
            <p><strong>CondoSmart</strong> - Sistema Integral de Gestión de Condominios</p>
            <p style="margin-top: 5px;">Este reporte fue generado automáticamente el ${fecha}</p>
        </div>
    </div>
</body>
</html>
`;

    // Download
    const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `reporte-${tipo}-${fechaArchivo}.html`;
    link.click();
};
