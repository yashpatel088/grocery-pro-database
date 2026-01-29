<?php
include "db_connect.php";

$result = mysqli_query($conn, "SELECT * FROM sales");
?>

<!DOCTYPE html>
<html>
<head>
    <title>Sales Report</title>
</head>
<body>
<h2>Sales Report</h2>

<table border="1" cellpadding="8">
<tr>
    <th>ID</th>
    <th>Product</th>
    <th>Qty</th>
    <th>Total</th>
    <th>Date</th>
</tr>

<?php while($row = mysqli_fetch_assoc($result)) { ?>
<tr>
    <td><?php echo $row['id']; ?></td>
    <td><?php echo $row['product_name']; ?></td>
    <td><?php echo $row['quantity']; ?></td>
    <td><?php echo $row['total']; ?></td>
    <td><?php echo $row['date']; ?></td>
</tr>
<?php } ?>

</table>
</body>
</html>
