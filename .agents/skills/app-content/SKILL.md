---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Deutsch, Richtstufe 9-10. Grundlage ist der Bauauftrag (`AUFTRAG.md`) und die Lernlandkarte Deutsch
(<https://lernapps.net/apps/map/deutsch.json>), Strang `deutsch/sprache`. Kein Lehrplan nötig.

Leitfrage: „Warum reden wir so verschieden, und was macht das mit den anderen?“

## Competencies

| Kapitel (Ordner) | Seite | Baustein |
|---|---|---|
| Sprachwandel (`wandel`) | `sprachwandel` | sprachwandel |
| Dialekt (`dialekt`) | `dialekt` | dialekt |
| Stil und Fachsprache (`stil`) | `nominalstil`, `fachsprache` | nominalstil-und-verbalstil, fachsprache |
| Sach- und Beziehungsebene (`ebenen`) | `sach-beziehung` | sach-und-beziehungsebene |
| Manipulation (`manipulation`) | `beeinflussen` | manipulation-durch-sprache |
| Diskriminierung (`diskriminierung`) | `diskriminierung` | diskriminierende-sprache |

Die „Ich kann“-Sätze stehen in der Karte; nicht umformulieren. Jedes Kapitel außer 6 beginnt mit `wiederholung`
(Recap-Seite ohne neuen Stoff).

## Content structure

Übungsseite: Abschnitt `einstieg` (Situation und Fund), `erklaerung`, `uebung` (von Erkennen bis Grenzfall),
`schreiben` (eine `open-task`). Höchstens 350 Wörter Erklärung. Jede Seite hat einen `scope`. Keine
Rahmengeschichte; Beispiele sind kurze Äußerungen und Textausschnitte.

## Terminology

„du“. Begriffe überall gleich: Regler, Stufe, Pol, Wortnetz, Steckbrief, Sachebene, Beziehungsebene, Verbalstil,
Nominalstil, Standardsprache, Dialekt, regionale Umgangssprache. Kein Dialekt heißt falsch oder lustig.
Abwertende Wörter für echte Gruppen werden nie ausgeschrieben.

## Exercise patterns

- `Regler` (Komponente): Modi `einordnen` (Stufe 1-5 und Merkmal), `fassung` (welche Fassung gehört auf eine
  Stufe), `reihe` (vom linken zum rechten Pol ordnen). Aufgaben stehen im Block (`aufgaben`) oder kommen aus
  `Stil.ts` / `Beeinflussung.ts` (`quelle`). Mehrere vertretbare Stufen: `stufen: [2, 3]`.
- `Wortnetz` (Komponente): Modi `verbinden` (Verbindungsname je Kandidat) und `steckbrief` (`ursache` oder
  `wertung`; `gilt` listet alle vertretbaren Antworten).
- `Umformen` (Komponente) mit `Stil.ts`: Verbalstil und Nominalstil aus Bauplänen.
- `ZweiEbenen` (Komponente): je Ebene eine von drei Deutungen.
- Dazu eingebaute Übungen (`single-choice`, `multiple-choice`, `categorization`) und je Seite eine `open-task`.

## Figures

Keine Bilder. Regler, Wortnetz und Tabellen sind die Darstellungen.

## Sources

DWDS (Wörter, Herkunft, „verhüllend“), Duden online (regionaler Gebrauch), Atlas zur deutschen Alltagssprache
(Brötchen, Artikel vor Vornamen), Wikipedia (Benrather Linie, Niederdeutsch, Berlinisch), Brüder Grimm,
„Der Froschkönig“ 1857 (gemeinfrei). Jedes Sprachwandel- und Dialektbeispiel an einer dieser Quellen prüfen.
„Rundstück“ ist kaum noch in Gebrauch; Niederdeutsch gilt als eigene Regionalsprache.

## Adding a chapter or round

1. Ordner unter `src/` mit `chapter.yaml`, in `src/app.yaml` eintragen. 2. Seiten mit `competencies` und `scope`,
gegebenenfalls `wiederholung` davor. 3. Übungen aus den Mustern oben, mit `examples`. 4. `npx vp build`,
`npx --no -- lernapps check`. 5. Diese Datei nachführen, committen.

## Rules learned from mistakes

None yet.
