<?php
include "db_connect.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name  = $_POST['product_name'];
    $price = $_POST['price'];
    $stock = $_POST['stock'];

    $query = "INSERT INTO products (product_name, price, stock)
              VALUES ('$name', '$price', '$stock')";

    mysqli_query($conn, $query);

    echo "Product Added Successfully";
}
?>
