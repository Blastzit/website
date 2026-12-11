---
layout: page
title: Media
eyebrow: Listen and watch
---

<p class="lead">Recordings, performances, and selected projects.</p>

{% capture video_cards %}
{% for video in site.data.media %}
  {% include youtube-video.html video=video %}
{% endfor %}
{% endcapture %}
{% assign video_cards = video_cards | strip %}

{% if video_cards != "" %}
<div class="media-grid">
{{ video_cards }}
</div>
{% else %}
New recordings will be added here soon.
{% endif %}
