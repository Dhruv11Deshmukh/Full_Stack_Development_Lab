<?php
include "db.php";
$id = $_GET['id'];

$result = $conn->query("SELECT * FROM students WHERE id=$id");
$row = $result->fetch_assoc();
?>

<!DOCTYPE html>
<html>
<head>
    <title>Edit Student</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">
<h2>Update Student</h2>

<form method="POST">
    <input type="text" name="name" value="<?php echo $row['name']; ?>">
    <input type="text" name="email" value="<?php echo $row['email']; ?>">
    <input type="text" name="phone" value="<?php echo $row['phone']; ?>">
    <input type="text" name="course" value="<?php echo $row['course']; ?>">
    <input type="submit" name="update" value="Update">
</form>

<?php
if (isset($_POST['update'])) {

    $name = $_POST['name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    $course = $_POST['course'];

    $sql = "UPDATE students SET 
            name='$name', email='$email', phone='$phone', course='$course'
            WHERE id=$id";

    if ($conn->query($sql)) {
        header("Location: index.php");
    } else {
        echo "<p class='error'>Update failed</p>";
    }
}
?>
</div>

</body>
</html>