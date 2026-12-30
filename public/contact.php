<?php
/* Formulaire de contact. Envoie un e-mail avec mail(), sans rien enregistrer d'autre qu'un compteur anti-abus. */
declare(strict_types=1);
const DESTINATAIRE = 'contact@marsan-signature.fr';
const MAX_PAR_HEURE = 5;

function repondre(int $code, bool $ok): never {
    $en = ($_POST['langue'] ?? '') === 'en';
    http_response_code($code);
    header('Cache-Control: no-store');
    if (str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json')) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok]);
        exit;
    }
    header('Content-Type: text/html; charset=utf-8');
    $texte = $ok ? ($en ? 'Thank you, your message is on its way.' : 'Merci, votre message est bien parti.')
                 : ($en ? 'The message was not sent. Write to ' : 'Le message n’est pas parti. Écrivez à ') . DESTINATAIRE . '.';
    echo '<!doctype html><html lang="' . ($en ? 'en' : 'fr') . '"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>MARSAN SIGNATURE</title><p>' . $texte . '</p><p><a href="' . ($en ? '/en/' : '/') . '">' . ($en ? 'Back' : 'Retour') . '</a></p>';
    exit;
}
function champ(string $nom, int $max): string {
    $v = $_POST[$nom] ?? '';
    return is_string($v) && mb_check_encoding($v, 'UTF-8') ? trim(mb_substr($v, 0, $max, 'UTF-8')) : '';
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') repondre(405, false);
// Champ invisible rempli, ou envoi en moins de deux secondes : un robot. On répond « ok » sans rien envoyer.
$debut = (int) ($_POST['t'] ?? 0);
if (champ('site', 200) !== '' || ($debut > 0 && microtime(true) * 1000 - $debut < 2000 && microtime(true) * 1000 >= $debut)) repondre(200, true);

$nom = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', champ('nom', 100));
$email = champ('email', 200);
$message = champ('message', 5000);
if ($nom === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) repondre(422, false);

// Limite par adresse IP, sur une heure, avec une empreinte et non l'adresse elle-même.
$dossier = sys_get_temp_dir() . '/marsan-contact';
@mkdir($dossier, 0700);
foreach (glob("$dossier/*") ?: [] as $vieux) if (filemtime($vieux) < time() - 3600) @unlink($vieux);
$fichier = $dossier . '/' . hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', __FILE__ . gmdate('Y-m-d'));
$envois = array_filter(array_map('intval', explode(',', (string) @file_get_contents($fichier))), fn($t) => $t > time() - 3600);
if (count($envois) >= MAX_PAR_HEURE) repondre(429, false);
$envois[] = time();
@file_put_contents($fichier, implode(',', $envois), LOCK_EX);

$sujet = mb_encode_mimeheader('[Contact] ' . $nom, 'UTF-8', 'B', "\r\n");
$corps = "Nom : $nom\nE-mail : $email\n\n" . str_replace("\r\n", "\n", $message) . "\n";
$entetes = ['From' => 'MARSAN SIGNATURE <' . DESTINATAIRE . '>', 'Reply-To' => $email, 'MIME-Version' => '1.0', 'Content-Type' => 'text/plain; charset=UTF-8', 'Content-Transfer-Encoding' => 'base64'];
$ok = mail(DESTINATAIRE, $sujet, chunk_split(base64_encode($corps)), $entetes);
repondre($ok ? 200 : 502, $ok);
