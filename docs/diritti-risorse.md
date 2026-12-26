# Diritti su immagini, font e librerie

Prima di vendere l'app ogni riga deve avere un'origine certa.

## Immagini pubblicate

| File | Origine | Stato |
| --- | --- | --- |
| `src/assets/images/tovaglia.svg` | disegnata per l'app | a posto |
| `src/assets/images/background/*.webp` | rielaborazione dello sfondo originale: venature originali, crepe ricalcate, telo ridisegnato | **origine dello sfondo da confermare** |
| `src/assets/images/panariello.webp` | da indicare | **da confermare** |
| `public/assets/Taglialatombola_logo_*.png` | da indicare | **da confermare** |
| Icone nei pulsanti (indietro, dischetto, fine partita, avviso) | SVG Repo | **licenza delle singole icone da verificare** |

Le immagini non utilizzate e la foto Depositphotos con filigrana sono state eliminate, ma restano nella cronologia di git.

## Font

| Font | Licenza |
| --- | --- |
| Rubik Maps | SIL Open Font License 1.1 |
| Rubik (solo cifre, nell'app "Rubik Numbers") | SIL Open Font License 1.1 |
| Sansita | SIL Open Font License 1.1 |

I file in `src/assets/fonts` contengono solo i caratteri usati. Per scrivere in Rubik Maps una lettera nuova, per esempio di un'altra lingua, il font va rigenerato.

## Librerie

React, Redux Toolkit, Framer Motion, i18next e fireworks-js sono sotto licenza MIT, che ammette l'uso commerciale mantenendo l'avviso di copyright.
