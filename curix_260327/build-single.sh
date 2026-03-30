CSS=$(cat dist/assets/index-Q3J-E8d1.css)
JS=$(cat dist/assets/index-CpgfJFZZ.js)

cat > dist/curix-standalone.html << HTMLEOF
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CURIX — AI 맞춤 브리핑</title>
  <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin />
  <link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" rel="stylesheet" />
  <style>
${CSS}
  </style>
</head>
<body>
  <div id="root"></div>
  <script type="module">
${JS}
  </script>
</body>
</html>
HTMLEOF
echo "Done: dist/curix-standalone.html ($(wc -c < dist/curix-standalone.html) bytes)"
