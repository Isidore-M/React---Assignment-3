<?php
// db.php
$host = "localhost";
$db_name = "tasktik_db";
$username = "root";
$password = "";

try {
    // Create a PDO connection with error reporting enabled
    $pdo = new PDO("mysql:host=$host;dbname=$db_name", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    // Return a JSON error if the connection fails
    die(json_encode(["error" => "Connection failed: " . $e->getMessage()]));
}
?>