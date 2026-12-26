---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 1 }
---

# Plan: explainer-versuch-c, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal


Lernende (Richtstufe 9-10) erkennen, wie Sprache sich wandelt, wie sie sich nach Region und Fach unterscheidet
und wie sie wirkt (sachlich, verletzend, beeinflussend). Sie ordnen ein, formen um, begründen die Wirkung und
schreiben Äußerungen sachlich um.

## Key decisions


- Archetyp `explainer`, Format 2: Der Auftrag gibt ihn vor; Erklärseiten mit Übungen passen.
- `strand: deutsch/sprache`, sechs Kapitel, sieben Übungsseiten (eine je Baustein), dazu Wiederholungsseiten.
- Nur der Auftrag zählt: Regler und Wortnetz sind neu gebaut, nach den Angaben im Auftrag; keine Vorarbeiten,
  keine `docs/konzepte/` (Vorgabe des Orchestrators).
- Eigene Komponenten: `Regler`, `Wortnetz`, `ZweiEbenen`, `Umformen` (Oberfläche zu `Stil.ts`) (guess).
- `stil.ts` heißt `Stil.ts`, weil Dateien in `src/components/` PascalCase brauchen.
- Keine Prüfer (Learner, Subject, Whole-app Check): erster Entwurf ohne Prüfer (Vorgabe).
- `scope` in `app.yaml` und auf jeder Seite: Die App hat `open-task`, der Tutor urteilt danach.
- Der Checkpoint zur Musterseite und die übrigen: vorgegebene Antwort (Auftrag an diese Session).

## Notes


### Strang und Bausteine (Lernlandkarte Deutsch, `https://lernapps.net/apps/map/deutsch.json`)

`deutsch/sprache`, in dieser Reihenfolge:

| Kapitel | Baustein (id) | setzt voraus | Wiederholung |
|---|---|---|---|
| 1 | sprachwandel | bedeutungswandel, erbwort-lehnwort-fremdwort | Wiederholungsseite |
| 2 | dialekt | standard-und-bildungssprache | Wiederholungsseite |
| 3 | nominalstil-und-verbalstil | nominalisierung-grossschreiben | Wiederholungsseite (auch standard-und-bildungssprache) |
| 3 | fachsprache | standard-und-bildungssprache, nominalstil-und-verbalstil | (Seite davor) |
| 4 | sach-und-beziehungsebene | kommunikationsmodell | Wiederholungsseite |
| 5 | manipulation-durch-sprache | rhetorische-figuren, nachricht-und-kommentar | Wiederholungsseite |
| 6 | diskriminierende-sprache | manipulation-durch-sprache | keine (Kapitel 5) |

### So wird geübt (Muster „German“ aus exercise-patterns)

Merken und erklären (Fund, dann Erklärung), Probe an der Form, nach einem Merkmal sortieren, umschreiben (welche
Fassung behält den Sinn, dann `open-task`), Grenzfall entscheiden.

### Umfang

- Drin: alle sieben Bausteine. Draußen: siehe „Abgrenzung“ im Auftrag.
- Sprache: nur Deutsch.

### Seiten und Kapitel

1 `wandel/`: wiederholung, sprachwandel · 2 `dialekt/`: wiederholung, dialekt · 3 `stil/`: wiederholung,
nominalstil, fachsprache · 4 `ebenen/`: wiederholung, sach-beziehung · 5 `manipulation/`: wiederholung,
beeinflussen · 6 `diskriminierung/`: diskriminierung.

### Wege und Fehlvorstellungen

- sprachwandel: aus Beispielen die Ursache erschließen (Fragen: Kam es von außen? Gab es die Sache vorher nicht?
  Ist es kürzer?). Fehlvorstellung: Wandel ist Verfall oder hat nur eine Ursache.
- dialekt: Wort, Laut, Grammatik neben die Standardform legen. Fehlvorstellung: Dialekt ist falsches Deutsch.
- nominalstil: verfolgen, wohin Verb und Subjekt wandern. Fehlvorstellung: Nur das Wort ändert sich, Fälle egal.
- fachsprache: Merkmale am Text markieren. Fehlvorstellung: Fachsprache ist nur Angeberei.
- sach-und-beziehungsebene: Signal suchen. Fehlvorstellung: Ein Satz sagt nur, was in den Wörtern steht.
- manipulation: Probe „Wird ein Grund genannt?“. Fehlvorstellung: Freundliche Wörter sind neutral.
- diskriminierung: Probe „Gilt das für jeden Einzelnen?“. Fehlvorstellung: Gut gemeinte oder witzige
  Verallgemeinerungen sind harmlos.

### Quellen (selbst geöffnet, 2026-12-26)

- Lernlandkarte Deutsch (oben).
- DWDS: Wörter Fenster, chillen, Smartphone, Kita, Akku, googeln, liken, backen, wegen, Preisanpassung
  („verhüllend“), Nullwachstum, freisetzen, Weck.
- Duden online: Semmel (bes. österreichisch, bayrisch), Schrippe (bes. berlinisch), Rundstück (norddeutsch).
- Atlas zur deutschen Alltagssprache: <https://www.atlas-alltagssprache.de/brotchen/>,
  <https://www.atlas-alltagssprache.de/artikelvorname/>.
- Wikipedia: Benrather Linie, Niederdeutsche Sprache, Berliner Dialekt, Schwäbische Dialekte, Bairische Dialekte.
- Brüder Grimm, Der Froschkönig (1857), Wortlaut nach <https://www.grimmstories.com/> (gemeinfrei);
  Wikisource war nicht erreichbar (429).

Zwei Abweichungen vom Auftrag, weil die Quellen es so sagen: „Rundstück“ ist laut Atlas kaum noch in Gebrauch;
Niederdeutsch gilt als eigene Regionalsprache (in der App so gesagt).

Ungeprüft: Dialektsätze sind aus belegten Einzelformen gebaut, nicht von Sprechern gelesen.

### Zweite Stufe: Prüfungen (drei Unteragenten, nur mit dem Prüfauftrag)

Die drei Aufgaben stehen unter „Code“. `lernapps plan done` hakt sie nicht ab, weil der Plan schon in „Commit“ steht
und dort als Nächstes die Selbsteinschätzung käme; erledigt sind alle drei.

**Musterseite (Learner Check), behoben:** fünfte Ursache fehlte in der Tabelle; „daß“, „wo“ und Dativ-e wurden in der
offenen Aufgabe verlangt, aber nirgends erklärt; Aufgabe und Punkte unklar („Zeitwort“); „backte“ ließ
Sprachökonomie nicht gelten; Hinweis nannte nur drei Fragen; Zuordnen wiederholte die Tabelle (jetzt neue Wörter).

**Ganze App (Whole-app Check), behoben:** Regler ohne erklärte Stufen (jetzt an jedem Regler, auch in der Lösung alle
gültigen Stufen); Rückmeldung beim Umformen in den Verbalstil verkehrt herum; kaputtes Deutsch in den Proben;
Wiederholungsseiten hießen alle gleich; Zorkianer vor ihrer Einführung; Köln/Westfalen, „wann Dialekt passt“ und
Bairisch nicht eingeführt; Wortnetz, rhetorische Frage, Lösungsmittel, Oberbegriff nicht erklärt; „Zwei Fragen“ vor
drei; Ben nicht eingeführt; wenige Übergänge.

**Fach (Subject Check), behoben:** „Ein Fremdwort“ → „Einem Fremdwort“; falscher Satz zu Nomen und „erfolgen“; Genitiv
bei transitiven Verben ergänzt; Fachsprache und Bildungssprache vorsichtiger; unsinnige erzeugte Sätze; rhetorische
und suggestive Frage als gegenseitige Falle; Einordnungen, die auch passen, gelten jetzt; Kärtchen verrieten die
Antwort; absurde Ablenker bei den zwei Ebenen; „gemischt“-Satz auf Stufe 4; Schulz von Thun genannt; Musterlösung
mit erfundenem Datum. Das Grimm-Zitat stimmt laut Prüfer im Wortlaut mit Wikisource überein (Zeichensetzung leicht
anders).

**Nicht umgesetzt:**
- Steigende Schwierigkeit über die Kapitel und eine Wirkungsanalyse an einem längeren echten Text: neue Aufgaben, die
  einen eigenen Ausbauschritt brauchen.
- Echte Gruppen statt erfundener in Kapitel 6: Vorgabe des Auftrags.
- Absurde falsche Merkmale in vielen Regler-Aufgaben, offensichtliche Fassungen, „wann passt Dialekt“, Karten beim
  Umformen verraten sich durch Kommas und Großschreibung: nur zum Teil oder nicht geändert.
- Wenige verschiedene Aufgaben in mehreren Übungen.
- „Worum geht es?“, „Aufgabe Nr.“, die Kennungen als Linktext auf Wiederholungsseiten, der Schluss ohne Abschlussseite:
  kommen von der Laufzeit.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Angenommen, wie du es vorschlägst. Offene Fragen entscheidest du selbst und schreibst sie in den Plan.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: „Ich erkenne, wie Sprache sich wandelt, wie sie sich nach Region und Fach unterscheidet und wie sie wirkt:
  sachlich, verletzend oder beeinflussend.“ (Auftrag, Leitidee)
- Learners: Deutsch, Richtstufe 9-10; Vorwissen laut „Baut auf“ im Auftrag.
- Model and focus: Übungen; Regler und Wortnetz tragen den Explainer (Auftrag, Didaktik). Kein Vorbild aus dem
  Katalog (Vorgabe).
- Hurdles: (guess) Dialekt gilt als „falsches Deutsch“; Fachsprache gilt als bloßes Schwierigreden; Sache und
  Beziehung werden vermischt; Beschönigung wird für neutral gehalten. Beispiele aus den Kapiteln des Auftrags.
- Content: Ich schreibe ihn nach dem Auftrag, mit Quellen. Kein eigenes Material.
- Amount: alle sechs Kapitel mit allen sieben Bausteinen.
- Languages: nur Deutsch.
- Look and feel: ruhig wie ein Arbeitsblatt, Dunkelmodus folgt dem Gerät (guess). Keine Rahmengeschichte
  (Auftrag: „Anker: keiner“).
- Terms: Regler, Stufe, Pol, Wortnetz, Steckbrief, Sachebene, Beziehungsebene, Verbalstil, Nominalstil.
- Finding the app: (guess) „Sprachwandel“, „Dialekt“, „Nominalstil“, „Manipulation durch Sprache“, Klasse 9/10.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Angenommen, wie du es vorschlägst. Offene Fragen entscheidest du selbst und schreibst sie in den Plan.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

Leitfrage: **Warum reden wir so verschieden – und was macht das mit den anderen?**

Kapitel: 1 Sprache ändert sich (Zeit) · 2 sie klingt nach Herkunft (Ort) · 3 sie passt sich dem Fach an · 4 sie
sagt etwas über uns zueinander · 5 sie kann lenken · 6 sie kann verletzen.

Muster: Fund → Erklärung → Übungen von Erkennen bis Grenzfall → Umschreiben (`open-task`).

- `Regler` (`Regler.vue/.ts`): Modi `einordnen`, `fassung`, `reihe`. Prüft Stufe (mehrere vertretbare möglich) und
  Merkmal; kann keine freien Umschreibungen prüfen. Daten im Block (`props`); Modus `einordnen` auch generiert aus
  `Stil.ts` und `Beeinflussung.ts`.
- `Wortnetz`: Modi `verbinden`, `steckbrief` (`ursache`, `wertung`); mehrere vertretbare Ursachen gelten.
- `Umformen` + `Stil.ts`: Satzpaare Verbal/Nominal aus Bauplan; Auswahl oder Wortkarten.
- `ZweiEbenen`: je Ebene eine von drei Deutungen; prüft nichts Freies.
- Neues Kapitel: Ordner unter `src/`, in `app.yaml` eintragen, Seiten mit `competencies`, Blöcke wie oben.

Seiten (Einstieg · Wechsel · Ergebnis):

- sprachwandel: alter Märchensatz · lesen, zuordnen, Steckbrief · drei Unterschiede begründen.
- dialekt: Brötchen beim Bäcker · vergleichen, Regler · erklären, wann Dialekt passt.
- nominalstil: zwei Fassungen eines Satzes · Regler, Umformen · selbst umformen.
- fachsprache: Schulbuchsatz · Wortnetz, Merkmale, zwei Regler · Absatz umschreiben.
- sach-beziehung: „Du hast schon wieder …“ · ZweiEbenen, Regler · Satz umschreiben.
- beeinflussen: Werbefrage · Wortnetz, Mittel, Regler · informierend umschreiben.
- diskriminierung: Satz über die 9c · Muster, Regler · genaue Aussage schreiben.

Skizzen: `.vibe/sketches/skizzen.md`.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite Kapitel 1: Wortnetz-Komponente, Wiederholungsseite und Seite sprachwandel mit Ursachen, Grammatik und Märchenvergleich
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] (skipped: erster Entwurf ohne Prüfer) Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] (skipped: erster Entwurf ohne Prüfer) Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Angenommen, wie du es vorschlägst. Offene Fragen entscheidest du selbst und schreibst sie in den Plan.
- [x] Kapitel 2: Regler-Komponente, Wiederholungsseite und Seite dialekt (Wörter, Laute, Grammatik, Regler)
- [x] Kapitel 3: Stil.ts, Umformen, Wiederholungsseite, Seiten nominalstil und fachsprache
- [x] Kapitel 4: ZweiEbenen, Wiederholungsseite, Seite sach-und-beziehungsebene
- [x] Kapitel 5: Beeinflussung.ts, Wiederholungsseite, Seite manipulation-durch-sprache
- [x] Kapitel 6: Seite diskriminierende-sprache
- [ ] Zweite Stufe: Learner Check der Musterseite sprachwandel durch einen eigenen Unteragenten; Befunde beheben und unter Notes notieren
- [ ] Zweite Stufe: Whole-app Check durch einen eigenen Unteragenten; Befunde beheben und unter Notes notieren
- [ ] Zweite Stufe: Subject Check aller Seiten durch einen eigenen Unteragenten; Befunde beheben und unter Notes notieren
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] (skipped: erster Entwurf ohne Prüfer) Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] (skipped: erster Entwurf ohne Prüfer) Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
