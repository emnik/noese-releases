# NOESE releases

Αυτό το repository περιέχει τις εκδόσεις (zip) του **NOESE**, ώστε το πρόσθετο NOESE KMS να τις βρίσκει και να τις προσφέρει ως ενημέρωση. Δεν περιέχει πηγαίο κώδικα.

This repository holds the release packages (zip) of **NOESE**, so that the NOESE KMS plugin can find them and offer them as an update. It contains no source code.

## Τι υπάρχει εδώ / What is here

Κάθε [release](../../releases) έχει δύο αρχεία:

- `NOESE-<έκδοση>-<ημερομηνία>.zip` — το πακέτο εγκατάστασης και ενημέρωσης.
- `latest.json` — το μέγεθος, το sha256 και η υπογραφή (ed25519) του zip.

Δύο κανάλια:

- **Stable** — κανονικές εκδόσεις, `v<έκδοση>`.
- **Test** — το release με tag `test`: δοκιμαστικές εκδόσεις, που αντικαθίστανται σε κάθε δοκιμή.

## Πώς ενημερώνεται ένα vault / How a vault updates

*Ρυθμίσεις → NOESE KMS → Update and backup → Update now.*

Το NOESE ελέγχει την υπογραφή πριν από οποιαδήποτε εγκατάσταση και δεν αλλάζει το υλικό σου· πάντα προηγείται πλήρες αντίγραφο ασφαλείας αν το επιλέξεις. Μπορείς επίσης να κατεβάσεις το zip και να το εφαρμόσεις χειροκίνητα με το **Apply update…**.

NOESE checks the signature before installing anything and never changes your content; a full backup is offered first. You can also download the zip and apply it by hand with **Apply update…**.

> Μην αποσυμπιέσεις το zip πάνω σε υπάρχον vault. / Do not unzip the package over an existing vault.

## Άδεια / Licence

NOESE: PolyForm Shield 1.0.0. Τα πρόσθετα τρίτων κρατούν τις δικές τους άδειες (βλ. `NOESE/Licenses/` μέσα στο πακέτο).
