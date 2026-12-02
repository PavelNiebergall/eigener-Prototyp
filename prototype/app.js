const app = document.querySelector("#app");

const state = {
  route: "search",
  search: {
    date: "2026-12-03",
    start: "09:00",
    end: "11:00",
    seats: 4,
    equipment: ""
  },
  selectedRoomId: null,
  reservations: []
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function setRoute(route) {
  state.route = route;
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
  app.focus();
}

function matchesEquipment(room, equipment) {
  return !equipment || room.equipment.includes(equipment);
}

function filteredRooms() {
  const { seats, equipment } = state.search;
  return rooms.filter((room) =>
    room.seats >= Number(seats) && matchesEquipment(room, equipment)
  );
}

function hasValidTime() {
  const { start, end } = state.search;
  return start && end && start < end;
}

function overlapsReservation(roomId) {
  const { date, start, end } = state.search;
  return state.reservations.some((reservation) =>
    reservation.roomId === roomId &&
    reservation.status === "bestätigt" &&
    reservation.date === date &&
    start < reservation.end &&
    end > reservation.start
  );
}

function renderSearch(message = "") {
  const search = state.search;
  const available = filteredRooms().filter((room) => !overlapsReservation(room.id));

  app.innerHTML = `
    <h1>Räume finden</h1>
    <p class="subtitle">Finde einen ruhigen Raum für deine Projektgruppe.</p>
    ${message}
    <form class="search-form" id="search-form">
      <div class="form-row">
        <label class="field">
          Datum
          <input type="date" name="date" value="${escapeHtml(search.date)}" required>
        </label>
        <label class="field">
          Plätze für Projektgruppe
          <input type="number" name="seats" min="1" max="20" value="${escapeHtml(search.seats)}" required>
        </label>
      </div>
      <div class="form-row">
        <label class="field">
          Von
          <input type="time" name="start" value="${escapeHtml(search.start)}" required>
        </label>
        <label class="field">
          Bis
          <input type="time" name="end" value="${escapeHtml(search.end)}" required>
        </label>
      </div>
      <label class="field">
        Ausstattung
        <select name="equipment">
          <option value="">Keine besondere Ausstattung</option>
          ${["Weißwand", "Whiteboard", "Bildschirm", "Beamer", "Steckdosen", "Stromversorgung", "Einzelarbeitsplätze"]
            .map((item) => `<option value="${escapeHtml(item)}" ${item === search.equipment ? "selected" : ""}>${escapeHtml(item)}</option>`)
            .join("")}
        </select>
      </label>
      <div class="actions">
        <button class="primary" type="submit">Räume anzeigen</button>
      </div>
    </form>
    <section aria-live="polite">
      <h2>Verfügbare Räume</h2>
      ${available.length ? `
        <div class="room-list">
          ${available.map((room) => `
            <article class="card">
              <div>
                <h2>${escapeHtml(room.name)}</h2>
                <p class="meta">${escapeHtml(room.building)} · ${escapeHtml(room.floor)} · bis ${room.seats} Plätze</p>
                ${room.equipment.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
              </div>
              <button class="primary" type="button" data-room-id="${escapeHtml(room.id)}">Raum ansehen</button>
            </article>
          `).join("")}
        </div>
      ` : `
        <div class="notice">Keine Räume passen zu diesen Angaben. Prüfe Zeitraum, Platzbedarf oder Ausstattung.</div>
      `}
    </section>
  `;

  document.querySelector("#search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    state.search = {
      date: form.get("date"),
      start: form.get("start"),
      end: form.get("end"),
      seats: form.get("seats"),
      equipment: form.get("equipment")
    };
    if (!state.search.date) {
      renderSearch(`<div class="notice error">Bitte wähle ein Datum.</div>`);
    } else if (!hasValidTime()) {
      renderSearch(`<div class="notice error">Die Startzeit muss vor der Endzeit liegen.</div>`);
    } else {
      renderSearch();
    }
  });

  document.querySelectorAll("[data-room-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedRoomId = button.dataset.roomId;
      state.route = "detail";
      render();
      app.focus();
    });
  });
}

function renderDetail() {
  const room = rooms.find((item) => item.id === state.selectedRoomId);
  if (!room) {
    setRoute("search");
    return;
  }

  app.innerHTML = `
    <h1>${escapeHtml(room.name)}</h1>
    <p class="subtitle">Prüfe die Raumdetails und reserviere anschließend den Zeitraum.</p>
    <div class="detail-grid">
      <div><strong>Ort</strong>${escapeHtml(room.building)}, ${escapeHtml(room.floor)}</div>
      <div><strong>Plätze</strong>Bis zu ${room.seats} Personen</div>
      <div><strong>Gewähltes Datum</strong>${escapeHtml(state.search.date)}</div>
      <div><strong>Gewählter Zeitraum</strong>${escapeHtml(state.search.start)}–${escapeHtml(state.search.end)} Uhr</div>
    </div>
    <p><strong>Ausstattung</strong></p>
    ${room.equipment.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
    <div class="actions">
      <button class="primary" type="button" id="to-reservation">Zur Reservierung</button>
      <button class="secondary" type="button" id="back-search">Zurück zur Raumliste</button>
    </div>
  `;

  document.querySelector("#to-reservation").addEventListener("click", () => {
    state.route = "reservation";
    render();
    app.focus();
  });
  document.querySelector("#back-search").addEventListener("click", () => setRoute("search"));
}

function renderReservation(message = "") {
  const room = rooms.find((item) => item.id === state.selectedRoomId);
  if (!room) {
    setRoute("search");
    return;
  }

  app.innerHTML = `
    <h1>Reservierung bestätigen</h1>
    <p class="subtitle">Prüfe die Angaben und lege die Reservierung an.</p>
    ${message}
    <form class="reservation-form" id="reservation-form">
      <label class="field">
        Name der Projektgruppe
        <input type="text" name="groupName" value="Projektgruppe Alpha" required>
      </label>
      <div class="detail-grid">
        <div><strong>Raum</strong>${escapeHtml(room.name)}</div>
        <div><strong>Datum</strong>${escapeHtml(state.search.date)}</div>
        <div><strong>Zeitraum</strong>${escapeHtml(state.search.start)}–${escapeHtml(state.search.end)} Uhr</div>
        <div><strong>Teilnehmende</strong><span id="participants-label">${escapeHtml(state.search.seats)}</span></div>
      </div>
      <label class="field">
        Anzahl Teilnehmende
        <input type="number" name="participants" min="1" max="${room.seats}" value="${escapeHtml(state.search.seats)}" required>
      </label>
      <div class="actions">
        <button class="primary" type="submit">Reservierung bestätigen</button>
        <button class="secondary" type="button" id="cancel-reservation">Abbrechen</button>
      </div>
    </form>
  `;

  const participantsInput = document.querySelector("[name='participants']");
  participantsInput.addEventListener("input", () => {
    document.querySelector("#participants-label").textContent = participantsInput.value;
  });

  document.querySelector("#cancel-reservation").addEventListener("click", () => setRoute("search"));
  document.querySelector("#reservation-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const participants = Number(form.get("participants"));
    const groupName = String(form.get("groupName")).trim();

    if (!groupName) {
      renderReservation(`<div class="notice error">Bitte gib einen Namen für die Projektgruppe ein.</div>`);
      return;
    }
    if (participants > room.seats) {
      renderReservation(`<div class="notice error">Der Raum hat nur ${room.seats} Plätze.</div>`);
      return;
    }
    if (overlapsReservation(room.id)) {
      renderReservation(`<div class="notice error">Dieser Zeitraum wurde inzwischen reserviert. Bitte wähle einen anderen Raum oder Zeitraum.</div>`);
      return;
    }

    state.reservations.push({
      id: `reservation-${Date.now()}`,
      roomId: room.id,
      groupName,
      participants,
      date: state.search.date,
      start: state.search.start,
      end: state.search.end,
      status: "bestätigt"
    });
    state.route = "reservations";
    render(`<div class="notice success">Die Reservierung wurde bestätigt.</div>`);
  });
}

function renderReservations(message = "") {
  const confirmedReservations = state.reservations.filter(
    (reservation) => reservation.status === "bestätigt"
  );

  app.innerHTML = `
    <h1>Meine Reservierungen</h1>
    <p class="subtitle">Alle bestätigten Projektraum-Buchungen im Überblick.</p>
    ${message}
    ${confirmedReservations.length ? `
      <div class="reservation-list">
        ${confirmedReservations.map((reservation) => {
          const room = rooms.find((item) => item.id === reservation.roomId);
          return `
            <article class="card">
              <div>
                <h2>${escapeHtml(room.name)}</h2>
                <p class="meta">${escapeHtml(reservation.date)} · ${escapeHtml(reservation.start)}–${escapeHtml(reservation.end)} Uhr</p>
                <p>${escapeHtml(reservation.groupName)} · ${reservation.participants} Teilnehmende</p>
                <span class="tag">${escapeHtml(reservation.status)}</span>
              </div>
              <button class="danger" type="button" data-cancel-id="${escapeHtml(reservation.id)}">Reservierung stornieren</button>
            </article>
          `;
        }).join("")}
      </div>
    ` : `
      <div class="notice">Noch keine Reservierungen vorhanden.</div>
    `}
    <div class="actions">
      <button class="primary" type="button" data-route="search">Weitere Räume finden</button>
    </div>
  `;

  document.querySelectorAll("[data-cancel-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const reservation = state.reservations.find((item) => item.id === button.dataset.cancelId);
      if (reservation) {
        reservation.status = "storniert";
      }
      renderReservations(`<div class="notice success">Die Reservierung wurde storniert.</div>`);
    });
  });
}

function render(message = "") {
  if (state.route === "search") {
    renderSearch(typeof message === "string" ? message : "");
  } else if (state.route === "detail") {
    renderDetail();
  } else if (state.route === "reservation") {
    renderReservation(typeof message === "string" ? message : "");
  } else if (state.route === "reservations") {
    renderReservations(typeof message === "string" ? message : "");
  }
}

document.querySelectorAll("[data-route]").forEach((button) => {
  button.addEventListener("click", () => setRoute(button.dataset.route));
});

render();
