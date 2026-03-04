<?php include "db.php"; ?>

<!DOCTYPE html>
<html>
<head>
    <title>Student Registration</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">
    <h2>Student Registration</h2>

    <form method="POST">
        <input type="text" name="name" placeholder="Enter Name">
        <input type="text" name="email" placeholder="Enter Email">
        <input type="text" name="phone" placeholder="Enter Phone">
        <input type="text" name="course" placeholder="Enter Course">
        <input type="submit" name="submit" value="Register">
    </form>

<?php
if (isset($_POST['submit'])) {

    $name = trim($_POST['name']);
    $email = trim($_POST['email']);
    $phone = trim($_POST['phone']);
    $course = trim($_POST['course']);

    // Validation
    if (empty($name) || empty($email) || empty($phone) || empty($course)) {
        echo "<p class='error'>All fields are required!</p>";
    }
    elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo "<p class='error'>Invalid email!</p>";
    }
    elseif (!preg_match("/^[0-9]{10}$/", $phone)) {
        echo "<p class='error'>Phone must be 10 digits!</p>";
    }
    else {
        $sql = "INSERT INTO students (name, email, phone, course)
                VALUES ('$name', '$email', '$phone', '$course')";

        if ($conn->query($sql)) {
            echo "<p class='success'>Registered Successfully!</p>";
        } else {
            echo "<p class='error'>Error: ".$conn->error."</p>";
        }
    }
}
?>
</div>

<div class="search-box">
    <form method="GET">
        <input type="text" name="search" placeholder="Search by name">
        <input type="submit" value="Search">
    </form>
</div>

<?php
if (isset($_GET['search'])) {
    $search = $_GET['search'];
    $result = $conn->query("SELECT * FROM students WHERE name LIKE '%$search%'");
} else {
    $result = $conn->query("SELECT * FROM students");
}

echo "<table>
<tr>
<th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Course</th><th>Actions</th>
</tr>";

while ($row = $result->fetch_assoc()) {
    echo "<tr>
    <td>{$row['id']}</td>
    <td>{$row['name']}</td>
    <td>{$row['email']}</td>
    <td>{$row['phone']}</td>
    <td>{$row['course']}</td>
    <td>
        <a href='edit.php?id={$row['id']}'>Edit</a> |
        <a href='delete.php?id={$row['id']}'>Delete</a>
    </td>
    </tr>";
}
echo "</table>";
?>

</body>
</html>