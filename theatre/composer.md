---
layout: page
title: Composer
eyebrow: Theatre
permalink: /theatre/composer/
---

<p class="lead">Original music shaped around story, atmosphere, and the practical life of a production.</p>

Bendit develops music in conversation with directors, performers, and designers. The process can move from early musical ideas and workshops through to a complete score, always with attention to dramatic pacing and the relationship between music and text.

## Selected credits

{% assign credits = site.data.theatre | where_exp: "credit", "credit.pages contains 'composer'" %}
{% include year-list.html items=credits %}

<p class="page-action"><a class="text-link" href="{{ '/contact/' | relative_url }}">Discuss a composition project <span aria-hidden="true">&#x2197;&#xFE0E;</span></a></p>
