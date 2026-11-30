/**
 * Kit "Antes de automatizar" · registro de asistentes
 * Este script va DENTRO de la hoja de Google donde se guardan los registros
 * (Extensiones > Apps Script). Recibe cada registro de la página pública
 * y lo guarda como una fila. La hoja se descarga como Excel desde
 * Archivo > Descargar > Microsoft Excel.
 */
var ENCABEZADOS = ["Fecha (Lima)", "Evento", "Nombre", "Correo", "Empresa", "Cargo", "País", "WhatsApp", "Quiere conversar", "Programa a revisar", "Acepta envío del kit", "Quiere contenidos", "Origen"];

function limpiar_(valor, maximo) {
  var texto = String(valor == null ? "" : valor).replace(/[\r\n\t]+/g, " ").trim().slice(0, maximo);
  /* evita que un texto que empieza con = + - @ se interprete como fórmula */
  if (/^[=+\-@]/.test(texto)) { texto = "'" + texto; }
  return texto;
}

function doPost(e) {
  var p = (e && e.parameter) || {};
  var nombre = limpiar_(p.nombre, 120);
  var correo = limpiar_(p.correo, 160);
  var empresa = limpiar_(p.empresa, 160);
  var cargo = limpiar_(p.cargo, 120);
  var pais = limpiar_(p.pais, 60);
  if (!nombre || !empresa || !cargo || !pais || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) || p.consentimiento !== "true") {
    return ContentService.createTextOutput("datos incompletos");
  }
  var candado = LockService.getScriptLock();
  candado.waitLock(20000);
  try {
    var hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (hoja.getLastRow() === 0) { hoja.appendRow(ENCABEZADOS); hoja.setFrozenRows(1); }
    var fecha = Utilities.formatDate(new Date(), "America/Lima", "yyyy-MM-dd HH:mm:ss");
    hoja.appendRow([fecha, limpiar_(p.evento, 80), nombre, correo, empresa, cargo, pais, limpiar_(p.telefono, 30),
      p.conversar === "true" ? "Sí" : "No", limpiar_(p.tema, 60), "Sí", p.novedades === "true" ? "Sí" : "No", limpiar_(p.origen, 40)]);
  } finally {
    candado.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}

function doGet() {
  return ContentService.createTextOutput("Registro activo");
}
