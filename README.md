# Bendit Chan Website

This is a Jekyll-based personal website for a pianist, composer, and musical director.

## Local development

1. Install Ruby 3.3+ with rbenv or another version manager.
2. Install Bundler:
   ```bash
   gem install bundler
   ```
3. Install dependencies:
   ```bash
   bundle install
   ```
4. Run locally:
   ```bash
   bundle exec jekyll serve
   ```
5. Visit http://localhost:4000

## Content updates

- Edit the markdown pages in the project root.
- Edit recital and concert listings in `_data/agenda.yml`. The timeline in `agenda.md` is generated automatically.
- Add videos in `_data/media.yml`, and edit the Media introduction in `media.md`.
- Edit credits for both Theatre pages in `_data/theatre.yml`.
- Edit the piano lesson information in `teaching.md`.
- Edit Maths archive entries in `_data/maths.yml`.
- The home-page photograph is `assets/images/piano.jpg`; its path, alt text, and caption are set in `_data/settings.yml`.
- Social profile URLs and the contact-form endpoint are kept in `_data/settings.yml`.

## Contact form

To use another form provider later, replace `contact_form_endpoint` in `_data/settings.yml`.

## Agenda format

Each event in `_data/agenda.yml` uses this format:

```yml
- date: 2026-09-15
  time: "19:30"
  title: Opening Concert
  venue: Studio Hall
  city: London
  with: "Alice Smith, violin · London Chamber Orchestra"
  programme:
    - Bach — Goldberg Variations
    - Ravel — Gaspard de la nuit
  link: ""
```

Give each event one `date` in `YYYY-MM-DD` format. Agenda sorts by that date. Quote optional times in 24-hour `HH:MM` format.

Use `with` for collaborators. Each work in `programme` gets its own list item. Set `link_label: Tickets` for ticket links. Agenda displays all listed entries, so remove past concerts from this file when you want them off the calendar.

## Theatre credits

Keep productions in `_data/theatre.yml` in reverse chronological order.

```yaml
- title: A New Musical
  year: 2027
  pages: [composer, musical-director]
  company: Imperial College MTSoc
  metadata:
    - Composer
    - Musical Director
  link: "https://example.com/tickets"
```

Use `pages` to pick one or both Theatre pages, `company` for the producing company or festival, and `metadata` for credits such as roles. An optional ticket URL in `link` makes the whole row clickable.

## Media videos

Add entries to `_data/media.yml` in the order you want them shown.

```yaml
- title: Recital at Milton Court
  youtube: "https://www.youtube.com/watch?v=VIDEO_ID"
  date: 2026-06-02
  venue: Milton Court Concert Hall
  with: "Performer Name, cello"
  description: An optional caption.
```

Paste an individual video's YouTube watch or share URL into `youtube`. The video needs to allow embedding. The recording `date` (in `YYYY-MM-DD` format), `venue`, `with` (collaborators) and `description` are optional.
