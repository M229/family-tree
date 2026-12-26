let f3Chart = null;

window.buildChart = function() {
  f3Chart = f3.createChart("#FamilyChart", TREE_DATA)
    .setTransitionTime(800)
    .setCardXSpacing(300)
    .setCardYSpacing(180);

  f3Chart.setCard(f3.CardHtml)
    .setCardDisplay([
      function(d) { return d.data["last name"] || ""; },
      function(d) { return d.data["first name"] || ""; },
      function(d) { return d.data["birthday"] || ""; },
      function(d) { return d.data["place"] || ""; }
    ])
    .setCardDim({ w: 275, h: 116, text_x: 12, text_y: 12 })
    .setMiniTree(true)
    .setOnCardClick(function(e, d) {
      f3Chart.updateMainId(d.data.id);
      f3Chart.updateTree({});
      openPersonDrawer(d.data);
    });

  f3Chart.updateMainId("yakov");
  f3Chart.updateTree({ initial: true });
};

function resetFocus() {
  if (!f3Chart) return;
  f3Chart.updateMainId("yakov");
  f3Chart.updateTree({});
}

function focusMaria() {
  if (!f3Chart) return;
  f3Chart.updateMainId("maria");
  f3Chart.updateTree({});
}

function openPersonDrawer(node) {
  const info = node.data || {};
  const isFemale = info.gender === "F";
  const badgeEl = document.getElementById("dRole");
  badgeEl.textContent = info.role || "Персона";
  badgeEl.className = "badge" + (isFemale ? " female" : "");

  document.getElementById("dName").textContent = (info["first name"] || "") + " " + (info["last name"] || "");
  let html =
    '<div class="info-block"><div class="info-label">Годы жизни</div><div class="info-val">' + (info.birthday || "—") + '</div></div>' +
    '<div class="info-block"><div class="info-label">Населённый пункт</div><div class="info-val">' + (info.place || "—") + '</div></div>';
  if (info.details) {
    Object.entries(info.details).forEach(function(item) {
      html += '<div class="info-block"><div class="info-label">' + item[0] + '</div><div class="notes-box' + (isFemale ? ' female' : '') + '">' + item[1] + '</div></div>';
    });
  }
  if (info.image) {
    html += '<div class="info-block"><div class="info-label">Архивный документ / фото</div><img class="scan-img" src="' + info.image + '" alt="Документ"></div>';
  }
  if (info.link) {
    html += '<a class="doc-link" href="' + info.link.url + '" target="_blank" rel="noopener">↗ ' + info.link.title + '</a>';
  }
  document.getElementById("dBody").innerHTML = html;
  document.getElementById("drawerBackdrop").classList.add("open");
}

function openSideList() {
  const badgeEl = document.getElementById("dRole");
  badgeEl.textContent = "Справочник для ГАБО";
  badgeEl.className = "badge";
  document.getElementById("dName").textContent = "Земляки и вероятные родственники (с. Пушкарное)";
  let html = '<p style="font-size:0.86rem;color:#9ca3af;margin-top:0">Кандидаты на родство из списков Первой мировой войны для сверки в ГАБО:</p>';
  SIDE_RELATIVES.forEach(function(p) {
    html += '<div class="info-block"><div class="info-label">' + p.role + '</div>' +
      '<div class="notes-box"><strong>' + p.name + '</strong> (' + p.dates + ')\n' + p.note +
      (p.link ? '\n<a class="doc-link" href="' + p.link + '" target="_blank" rel="noopener">↗ Открыть карточку в архиве</a>' : '') +
      '</div></div>';
  });
  document.getElementById("dBody").innerHTML = html;
  document.getElementById("drawerBackdrop").classList.add("open");
}

function closeDrawer() {
  document.getElementById("drawerBackdrop").classList.remove("open");
}
