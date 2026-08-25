<?php

$url = "https://uiverse.io/SmookyDev/sharp-stingray-58";

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36');
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);

$html = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

echo "HTTP Code: " . $httpCode . "\n";
echo "HTML Length: " . strlen($html) . "\n";

// Look for image urls or og:image or meta tags
preg_match_all('/<meta[^>]+>/i', $html, $matches);
foreach ($matches[0] as $meta) {
    if (strpos($meta, 'image') !== false || strpos($meta, 'og:') !== false || strpos($meta, 'twitter:') !== false) {
        echo "META: " . htmlspecialchars($meta) . "\n";
    }
}

// Look for img src or svg or canvas or preview urls
preg_match_all('/https:\/\/[^"\']+\.(png|jpg|jpeg|svg|webp)/i', $html, $imgs);
echo "Found Images:\n";
print_r(array_unique($imgs[0]));

?>
