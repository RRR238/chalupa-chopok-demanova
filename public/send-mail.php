<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false]);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);
if (!$data) {
    http_response_code(400);
    echo json_encode(['ok' => false]);
    exit;
}

$fullName = htmlspecialchars(trim($data['fullName'] ?? ''), ENT_QUOTES);
$phone    = htmlspecialchars(trim($data['phone']    ?? ''), ENT_QUOTES);
$email    = filter_var(trim($data['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$checkIn  = htmlspecialchars(trim($data['checkIn']  ?? ''), ENT_QUOTES);
$checkOut = htmlspecialchars(trim($data['checkOut'] ?? ''), ENT_QUOTES);
$guests   = intval($data['guests'] ?? 1);
$message  = htmlspecialchars(trim($data['message']  ?? ''), ENT_QUOTES);

if (!$fullName || !$email) {
    http_response_code(400);
    echo json_encode(['ok' => false]);
    exit;
}

$to      = 'info@travelun.sk';
$subject = '=?UTF-8?B?' . base64_encode("Nová dopyt – Chalupa Chopok Demänová") . '?=';

$body  = "Meno:         $fullName\n";
$body .= "Telefón:      $phone\n";
$body .= "E-mail:       $email\n";
$body .= "Check-in:     $checkIn\n";
$body .= "Check-out:    $checkOut\n";
$body .= "Počet hostí:  $guests\n";
$body .= "\nSprávna:\n$message\n";

$headers  = "From: Chalupa Chopok <noreply@travelun.sk>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "Content-Transfer-Encoding: base64\r\n";

$sent = mail($to, $subject, base64_encode($body), $headers);

echo json_encode(['ok' => (bool)$sent]);
