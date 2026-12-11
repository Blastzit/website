---
layout: page
title: Agenda
eyebrow: Performances and appearances
---

{% assign events = site.data.agenda.events | sort: "date" %}

{% if events.size > 0 %}
<div class="timeline">
  {% for event in events %}
  {% assign date = event.date | date: "%Y-%m-%d" %}
  {% assign time = event.time | strip %}
  {% assign venue = event.venue | strip %}
  {% assign city = event.city | strip %}
  {% assign link = event.link | strip %}
  <article class="timeline-event">
    <time class="timeline-date" datetime="{{ date }}{% if time != '' %}T{{ time | escape }}{% endif %}">
      <span class="timeline-day">{{ date | date: "%d" }}</span>
      <span class="timeline-month">{{ date | date: "%B" }}</span>
      <span class="timeline-year">{{ date | date: "%Y" }}</span>
      {% if time != "" %}<span class="timeline-time">{{ time | escape }}</span>{% endif %}
    </time>
    <div class="timeline-marker" aria-hidden="true"></div>
    <div class="timeline-details">
      <h2>{{ event.title }}</h2>
      {% if venue != "" or city != "" %}
      <p class="timeline-location event-location">
        {{ venue | escape }}{% if venue != "" and city != "" %}<span aria-hidden="true"> · </span>{% endif %}{{ city | escape }}
      </p>
      {% endif %}
      {% if event.with and event.with != "" %}
      <p class="timeline-with event-detail"><span>With</span> {{ event.with }}</p>
      {% endif %}
      {% if event.programme and event.programme.size > 0 %}
      <ul class="timeline-programme">
        {% for work in event.programme %}<li>{{ work }}</li>{% endfor %}
      </ul>
      {% endif %}
      {% if link != "" %}<a class="text-link" href="{{ link | relative_url | escape }}" target="_blank" rel="noreferrer">{{ event.link_label | default: "Details" | escape }} <span aria-hidden="true">&#x2197;&#xFE0E;</span></a>{% endif %}
    </div>
  </article>
  {% endfor %}
</div>
{% else %}
<p>New performance dates will be announced soon.</p>
{% endif %}
