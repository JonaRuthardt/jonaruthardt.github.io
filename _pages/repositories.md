---
layout: page
permalink: /repositories/
title: Open-Source Research
description: Discover a curated selection of open-source repositories reflecting my contributions to the field of Artificial Intelligence. Explore projects that emphasize collaborative efforts and contribute to the ongoing advancements in this domain.
nav: true
nav_order: 4
---

## GitHub Profile

{% if site.data.repositories.github_users %}
<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% for user in site.data.repositories.github_users %}
    {% include repository/repo_user.html username=user %}
  {% endfor %}
</div>

---

{% if site.repo_trophies.enabled %}
{% for user in site.data.repositories.github_users %}
  {% if site.data.repositories.github_users.size > 1 %}
  <h4>{{ user }}</h4>
  {% endif %}
  <div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% include repository/repo_trophies.html username=user %}
  </div>

  ---

{% endfor %}
{% endif %}
{% endif %}

## Highlighted GitHub Repositories

{% if site.data.repositories.github_repos %}
{% assign repositories_by_stars = site.data.repositories.github_repos | sort: "stars" | reverse %}
<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center" data-github-repositories>
  {% for repo in repositories_by_stars %}
    {% include repository/repo.html repository=repo %}
  {% endfor %}
</div>
<script type="module" src="{{ '/assets/js/repository-stars.js' | relative_url }}"></script>
{% endif %}
