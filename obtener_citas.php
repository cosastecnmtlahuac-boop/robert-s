<?php
header("Content-Type: application/json");

$archivo = "citas.json";

if (!file_exists($archivo)) {
    echo json_encode([]);
    exit;
}

$contenido = file_get_contents($archivo);
$citas = json_decode($contenido, true);

if (!is_array($citas)) {
    $citas = [];
}

echo json_encode($citas);
?>
