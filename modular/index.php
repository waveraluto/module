<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Simple Modular Cities</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>

  <h1>Cities</h1>

  <div class="container">
    <nav class="sidebar">
      <a href="?page=london" data-page="london">London</a>
      <a href="?page=paris" data-page="paris">Paris</a>
      <a href="?page=tokyo" data-page="tokyo">Tokyo</a>
    </nav>

    <section id="content" class="content">
      <?php
        if (isset($_GET['page'])) {
            $page = $_GET['page'];
            $allowed_pages = ['london', 'paris', 'tokyo'];

            if (in_array($page, $allowed_pages)) {
                include "modules/$page.php";
            } else {
                echo "<p>Page not found.</p>";
            }
        } else {
            echo "<p>Welcome! Click a city to learn more.</p>";
        }
      ?>
    </section>
  </div>

</body>
</html>
