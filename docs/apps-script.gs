/* Recibe los resultados de los estudiantes y los guarda en una hoja de cálculo de Google. */
var NOMBRE_HOJA = "Resultados Guías y laboratorios";
function hoja_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty("SHEET_ID"), ss;
  if (id) { ss = SpreadsheetApp.openById(id); }
  else {
    ss = SpreadsheetApp.create(NOMBRE_HOJA);
    props.setProperty("SHEET_ID", ss.getId());
    ss.getSheets()[0].appendRow(["Fecha", "Alumno", "Área", "Grado", "Actividad", "Aciertos", "Total", "Porcentaje", "Por competencia"]);
  }
  return ss.getSheets()[0];
}
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  hoja_().appendRow([new Date(), String(d.alumno || "").slice(0, 60), d.area, d.grado, d.actividad, Number(d.aciertos), Number(d.total), Number(d.porcentaje), d.competencias]);
  return ContentService.createTextOutput("ok");
}
function doGet() { return ContentService.createTextOutput("Servicio activo"); }
