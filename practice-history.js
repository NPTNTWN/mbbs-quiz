const practiceHistory = (() => {
  const key = (paperId) => "mbbsquiz:history:v1:" + paperId;
  const read = (paperId) => {
    const records = JSON.parse(localStorage.getItem(key(paperId)) ?? "[]");
    if (!Array.isArray(records)) throw new Error("Invalid practice history");
    return records;
  };
  const write = (paperId, records) =>
    localStorage.setItem(key(paperId), JSON.stringify(records));
  const newId = () =>
    crypto.randomUUID?.() ??
    Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-");

  function record(paperId, attempt) {
    try {
      const records = read(paperId);
      if (!records.some((item) => item.id === attempt.id)) {
        write(paperId, [
          ...records,
          { ...attempt, paperId, completedAt: Date.now() },
        ]);
      }
    } catch {
      /* The results screen remains available when history storage fails. */
    }
  }

  function show(paper) {
    const dialog = document.getElementById("practice-history");
    const content = dialog.querySelector(".history-content");
    const append = (parent, tag, text) => {
      const element = document.createElement(tag);
      element.textContent = text;
      parent.append(element);
      return element;
    };
    const score = (item) => (item.of ? `${item.score}/${item.of}` : "Ungraded");
    let visibleCount = 5;
    function render() {
      content.replaceChildren();
      try {
        const attempts = read(paper.id).sort(
          (a, b) => b.completedAt - a.completedAt,
        );
        const summary = append(content, "div", "");
        summary.className = "history-summary";

        const count = append(summary, "div", "");
        count.className = "history-stat";

        append(count, "strong", String(attempts.length));
        append(
          count,
          "small",
          attempts.length === 1 ? "Completed attempt" : "Completed attempts",
        );

        const bestGroup = append(summary, "div", "");
        bestGroup.className = "history-best-group";

        let hasBest = false;

        for (const status of ["Verified", "Provisional", "Personal keys"]) {
          const best = attempts
            .filter((item) => item.status === status && item.of)
            .sort(
              (a, b) =>
                b.score / b.of - a.score / a.of || a.duration - b.duration,
            )[0];

          if (best) {
            hasBest = true;
            const stat = append(bestGroup, "div", "");
            stat.className = "history-stat";

            append(stat, "strong", score(best));
            append(stat, "small", "Best score");
            append(stat, "small", status);
          }
        }

        if (!hasBest) {
          const stat = append(bestGroup, "div", "");
          stat.className = "history-stat";

          append(stat, "strong", "—");
          append(stat, "small", "Best score");
        }
        for (const [prefix, label] of [
          ["mbbsquiz:", "Saved best score"],
          ["mbbsquiz:provisional-result:", "Saved provisional result"],
        ]) {
          const saved = JSON.parse(localStorage.getItem(prefix + paper.id));
          const result = saved?.historyId ? saved.legacy : saved;
          if (result?.of)
            append(
              content,
              "p",
              `Legacy ${label.toLowerCase()} · ${score(result)}`,
            );
        }
        if (!attempts.length)
          append(content, "p", "Completed MCQ attempts will appear here.");
        const list = append(content, "ul", "");
        list.className = "history-list";

        for (const item of attempts.slice(0, visibleCount)) {
          const row = append(list, "li", "");
          row.className = "history-entry";

          const details = append(row, "div", "");
          details.className = "history-details";

          append(details, "strong", score(item));

          const date = new Date(item.completedAt);
          append(
            details,
            "div",
            date.toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            }) +
              " · " +
              date.toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
              }),
          );

          append(details, "small", item.status);

          const duration = append(row, "span", formatTime(item.duration));
          duration.className = "history-duration";
          if (item.pending)
            append(
              row,
              "div",
              `${item.pending} ungraded · ${item.pendingAnswered} answered`,
            );
          const remove = append(row, "button", "");

          remove.innerHTML = `
  <svg width="18" height="18"
       viewBox="0 0 24 24"
       fill="none"
       stroke="currentColor"
       stroke-width="1.6"
       stroke-linecap="round"
       stroke-linejoin="round"
       aria-hidden="true">
    <path d="M3 6h18M8 6V4h8v2"/>
    <path d="M5 6l1 14h12l1-14"/>
    <path d="M10 10v6M14 10v6"/>
  </svg>
`;

          remove.title = "Delete attempt";
          remove.type = "button";
          remove.className = "history-delete";
          remove.setAttribute(
            "aria-label",
            `Delete attempt from ${new Date(item.completedAt).toLocaleString()}`,
          );
          remove.onclick = () => {
            if (!confirm("Delete this completed attempt from history?")) return;
            try {
              write(
                paper.id,
                read(paper.id).filter((entry) => entry.id !== item.id),
              );
              render();
              dialog.querySelector(".history-close").focus();
            } catch {
              append(content, "p", "Could not delete this attempt.");
            }
          };
        }
        if (attempts.length > 5) {
          const more = append(
            content,
            "button",
            visibleCount >= attempts.length
              ? "Show less"
              : `Show more (${attempts.length - visibleCount})`,
          );

          more.type = "button";
          more.className = "history-more";

          more.onclick = () => {
            visibleCount =
              visibleCount >= attempts.length ? 5 : visibleCount + 5;
            render();
          };
        }
      } catch {
        append(
          content,
          "p",
          "Practice history is unavailable in this browser.",
        );
      }
    }
    render();
    if (!dialog.open) dialog.showModal();
  }

  return { newId, record, show };
})();
