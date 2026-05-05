<?php
// tasks.php - Located in htdocs/tasktik/api/
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle preflight 'OPTIONS' request for CORS (necessary for React 'fetch')
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Database configuration
$host = "localhost";
$db_name = "tasktik_db";
$username = "root";
$password = "";

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db_name", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(["error" => "Connection failed: " . $e->getMessage()]);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    // 1. READ: Fetch all tasks
    case 'GET':
        $stmt = $pdo->query("SELECT * FROM tasks ORDER BY due_date ASC");
        $tasks = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($tasks);
        break;

    // 2. CREATE: Add a new task from the React "+ New Task" modal
    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);
        
        // Validation: Ensure 'name' is provided as per your application model
        if(!empty($data['name'])) {
            $sql = "INSERT INTO tasks (name, role, due_date, priority, status) VALUES (?, ?, ?, ?, ?)";
            $stmt = $pdo->prepare($sql);
            
            // Default values if they aren't passed from the frontend
            $role = $data['role'] ?? 'General';
            $due_date = $data['due_date'] ?? date('Y-m-d');
            $priority = $data['priority'] ?? 'Medium';
            $status = $data['status'] ?? 'Pending';
            
            if($stmt->execute([$data['name'], $role, $due_date, $priority, $status])) {
                http_response_code(201);
                echo json_encode([
                    "message" => "Task created successfully",
                    "id" => $pdo->lastInsertId()
                ]);
            } else {
                http_response_code(500);
                echo json_encode(["error" => "Unable to create task"]);
            }
        } else {
            http_response_code(400);
            echo json_encode(["error" => "Missing required field: name"]);
        }
        break;

    // 3. DELETE: Remove a task using the 'id' parameter
    case 'DELETE':
        if(isset($_GET['id'])) {
            $id = $_GET['id'];
            $stmt = $pdo->prepare("DELETE FROM tasks WHERE id = ?");
            if($stmt->execute([$id])) {
                echo json_encode(["message" => "Task deleted successfully"]);
            } else {
                http_response_code(500);
                echo json_encode(["error" => "Unable to delete task"]);
            }
        } else {
            http_response_code(400);
            echo json_encode(["error" => "No task ID provided"]);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(["error" => "Method Not Allowed"]);
        break;
}
?>