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
(Recap-Seite ohne neuen Stoff). Kapitel 6 hat keine; es verweist im Einstieg auf Kapitel 5.

## Content structure

Übungsseite: Abschnitt `einstieg` (Situation und Fund), `erklaerung`, `uebung` (von Erkennen bis Grenzfall),
`schreiben` (eine `open-task`). Höchstens 350 Wörter Erklärung. Jede Seite hat einen `scope`. Keine
Rahmengeschichte; Beispiele sind kurze Äußerungen und Textausschnitte.

## Terminology

„du“. Begriffe überall gleich: Regler, Stufe, Pol, Wortnetz, Steckbrief, Sachebene, Beziehungsebene, Verbalstil,
Nominalstil, Standardsprache, Dialekt, regionale Umgangssprache. Kein Dialekt heißt falsch oder lustig.
Abwertende Wörter für echte Gruppen werden nie ausgeschrieben.

## Exercise patterns

Komponenten liegen in `src/components/` (`<Name>.vue`, `.ts`, `.test.ts`). Aufgabendaten stehen unter `props` im
Block; jeder Block hat `examples` mit `accepted` und `rejected` und festem `seed`.

| Komponente | `props` | Antwort |
|---|---|---|
| `Regler` | `modus`, `links`, `rechts`, `stufen?` (Bedeutung der Stufen 1 bis 5, immer angeben); je Modus `einordnungen` (`text`, `stufe`, `auch?`, `merkmale`, `falsch`, `hinweis`) oder `quelle: stil \| beeinflussung`; `botschaften` (`botschaft`, `ziel`, `fassungen`); `reihen` (`auftrag`, `karten`) | `einordnen`: `{stufe, merkmal}`; `fassung`: Index der Fassung; `reihe`: Indizes in neuer Reihenfolge |
| `Wortnetz` | `modus: verbinden` mit `netze` (`kern`, `satz`, `kandidaten`: `wort`, `beziehung`, `auch?`, `grund`); `modus: steckbrief` mit `steckbriefe` (`feld: ursache \| wertung`, `gilt` = alle vertretbaren Werte) | Liste der Verbindungsnamen; ein Wert |
| `Umformen` | `art: auswahl \| karten`; Aufgaben aus `Stil.ts` (Verbal- und Nominalstil aus Bauplänen) | siehe `Umformen.ts` |
| `ZweiEbenen` | `aufgaben` (Gespräche mit je drei Deutungen für Sache und Beziehung) | `{sache, beziehung}` |

`Stil.ts` (Wörter und Baupläne) und `Beeinflussung.ts` (Themen und Mittel) erzeugen Aufgaben aus dem `seed`; neue
Einträge dort müssen die Tests über viele Seeds bestehen. `Zufall.ts` liefert den Zufall mit `seed`.

Dazu eingebaute Übungen (`single-choice`, `multiple-choice`, `true-false`, `matching`, `categorization`) und je
Seite eine `open-task`, deren `points` auf den Abschnitt `#erklaerung` verweisen.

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

- Ein Hinweis in `categorization` nennt nie die Kategorie selbst.
- Jede Kategorie braucht mindestens zwei Einträge.
- Tabellen: höchstens zwei Spalten mit kurzen Einträgen, sonst sind sie bei 360 px zu breit; eher eine Liste.
- Die erste Übung oder Tabelle steht früh auf der Seite, nicht hinter vielen Textblöcken.
- Jeder Regler sagt, was seine fünf Stufen bedeuten.
- Erzeugte Sätze müssen Sinn ergeben: Jeder Bauplan in `Stil.ts` nennt seine `zeiten`.
- Eine falsche Wahl darf nicht auch vertretbar sein (rhetorische und suggestive Frage nie gegeneinander).
- Was eine offene Aufgabe verlangt, steht vorher in der Erklärung.
- Kärtchen verraten die Antwort nicht (`wann: Wort A`, nicht `beschönigt`).
- Beispiele zu Abwertung nutzen erfundene Gruppen; ein Klischee wird immer als Klischee benannt.
