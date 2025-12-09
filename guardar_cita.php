<?php
header("Content-Type: text/plain");
$archivo = "citas.json";
if (
    empty($_POST["nombre"]) ||
    empty($_POST["telefono"]) ||
    empty($_POST["fecha"]) ||
    empty($_POST["hora"])
) {
    echo "ERROR: Datos incompletos.";
    exit;
}
$nombre = $_POST["nombre"];
$telefono = $_POST["telefono"];
$fecha = $_POST["fecha"];
$hora = $_POST["hora"];
$nueva_cita = array(
    "nombre" => $nombre,
    "telefono" => $telefono,
    "fecha" => $fecha,
    "hora" => $hora
); 
if (file_exists($archivo)) {
    $contenido = file_get_contents($archivo);
    $citas = json_decode($contenido, true);

    if (!is_array($citas)) {
        $citas = [];
    }
} else {
    $citas = [];
} 
foreach ($citas as $cita) {
    if ($cita["fecha"] === $fecha && $cita["hora"] === $hora) {
        echo "ERROR: La fecha y hora seleccionadas ya están ocupadas.";
        exit;
    }
}
$citas[] = $nueva_cita;
file_put_contents($archivo, json_encode($citas, JSON_PRETTY_PRINT));
echo "OK";
?>
