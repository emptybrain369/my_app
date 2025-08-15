<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Typing Speed Test</title>
  <!-- CSS files -->
  <!-- FontAwesome CSS -->
  <link rel="stylesheet" href="css/all.min.css" />
  <!-- Bootstrap CSS -->
  <link rel="stylesheet" href="css/bootstrap.min.css" />
  <!-- Main CSS -->
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
 <div class="container">
   <!-- Header Title -->
   <h1>Typing Speed Test</h1>
    <!-- Buttons -->
    <button id="startBtn">Start</button>
    <button id="exitBtn">Exit</button>
    <!-- Reference Sentence -->
    <div id="referenceText">Click 'Start' to begin the test.</div>
    <!-- Input Text Area -->
    <div class="typing-area">
      <textarea
        id="inputArea"
        placeholder="Start typing here..."
        disabled
        autocomplete="off"
        autocorrect="off"
        autocapitalize="off"
        spellcheck="false"
      ></textarea>
    </div>
    <!-- Display Output -->
    <div class="stats">
      <p><strong>Time Left:</strong> <span id="timer">60</span> sec</p>
      <p><strong>Total Words:</strong> <span id="totalWords">0</span></p>
      <p><strong>Correct Words:</strong> <span id="correctWords">0</span></p>
      <p><strong>WPM:</strong> <span id="wpm">0</span></p>
      <p><strong>Accuracy:</strong> <span id="accuracy">0</span>%</p>
    </div>
  </div>
  <!-- JS files -->
  <!-- Jquery JS -->
  <script src="js/jquery-3.6.3.min.js"></script>
  <!-- FontAwesome JS -->
  <script src="js/all.min.js"></script>
  <!-- Bootstrap JS -->
  <script src="js/bootstrap.bundle.min.js"></script>
  <!-- Main JS -->
  <script src="js/app.js"></script>
</body>
</html>