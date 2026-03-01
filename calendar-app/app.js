const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const daysGrid = document.getElementById("daysGrid");
const monthLabel = document.getElementById("monthLabel");
const selectedDateEl = document.getElementById("selectedDate");
const eventList = document.getElementById("eventList");
const eventForm = document.getElementById("eventForm");
const eventTitle = document.getElementById("eventTitle");
const eventTime = document.getElementById("eventTime");
const eventLocation = document.getElementById("eventLocation");
const eventNotes = document.getElementById("eventNotes");

const storageKey = "atlas-calendar-events";

const state = {
  current: startOfDay(new Date()),
  selected: startOfDay(new Date()),
  events: loadEvents(),
};

function loadEvents() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) {
      return {};
    }
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object") {
      return {};
    }
    return data;
  } catch (error) {
    return {};
  }
}

function saveEvents() {
  localStorage.setItem(storageKey, JSON.stringify(state.events));
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function toDateKey(date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDateLong(date) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

function formatAriaDate(date) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(date);
}

function getEventsForDate(dateKey) {
  return state.events[dateKey] || [];
}

function setSelectedDate(date) {
  state.selected = startOfDay(date);
  if (
    state.current.getFullYear() !== date.getFullYear() ||
    state.current.getMonth() !== date.getMonth()
  ) {
    state.current = new Date(date.getFullYear(), date.getMonth(), 1);
  }
  renderCalendar();
  renderEvents();
}

function renderCalendar() {
  const year = state.current.getFullYear();
  const month = state.current.getMonth();
  const firstDay = new Date(year, month, 1);
  const startIndex = (firstDay.getDay() + 6) % 7;
  const gridStart = new Date(year, month, 1 - startIndex);
  const todayKey = toDateKey(new Date());
  const selectedKey = toDateKey(state.selected);

  monthLabel.textContent = `${monthNames[month]} ${year}`;
  daysGrid.innerHTML = "";

  for (let i = 0; i < 42; i += 1) {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + i);
    const dateKey = toDateKey(date);

    const dayButton = document.createElement("button");
    dayButton.type = "button";
    dayButton.className = "day";
    dayButton.setAttribute("aria-label", formatAriaDate(date));
    if (date.getMonth() !== month) {
      dayButton.classList.add("is-other");
    }

    if (dateKey === todayKey) {
      dayButton.classList.add("is-today");
    }

    if (dateKey === selectedKey) {
      dayButton.classList.add("is-selected");
    }

    dayButton.addEventListener("click", () => setSelectedDate(date));

    const dayNumber = document.createElement("span");
    dayNumber.className = "day-number";
    dayNumber.textContent = date.getDate();

    const meta = document.createElement("div");
    meta.className = "day-meta";

    if (dateKey === todayKey) {
      const badge = document.createElement("span");
      badge.className = "day-badge";
      badge.textContent = "Today";
      meta.appendChild(badge);
    }

    const eventCount = getEventsForDate(dateKey).length;
    if (eventCount > 0) {
      const count = document.createElement("span");
      count.className = "event-count";
      count.textContent = eventCount;
      meta.appendChild(count);
    }

    dayButton.appendChild(dayNumber);
    dayButton.appendChild(meta);
    daysGrid.appendChild(dayButton);
  }
}

function renderEvents() {
  const dateKey = toDateKey(state.selected);
  const events = getEventsForDate(dateKey);
  selectedDateEl.textContent = formatDateLong(state.selected);

  eventList.innerHTML = "";

  if (events.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "No events yet. Add the first one.";
    eventList.appendChild(empty);
    return;
  }

  const sorted = [...events].sort((a, b) => {
    if (a.time && b.time) {
      return a.time.localeCompare(b.time);
    }
    if (a.time) {
      return -1;
    }
    if (b.time) {
      return 1;
    }
    return a.title.localeCompare(b.title);
  });

  sorted.forEach((event) => {
    const item = document.createElement("li");
    item.className = "event-item";

    const details = document.createElement("div");
    const title = document.createElement("div");
    title.className = "event-title";
    title.textContent = event.title;

    const meta = document.createElement("div");
    meta.className = "event-meta";

    const time = document.createElement("span");
    time.textContent = event.time ? `Time: ${event.time}` : "Anytime";
    meta.appendChild(time);

    if (event.location) {
      const location = document.createElement("span");
      location.textContent = `Location: ${event.location}`;
      meta.appendChild(location);
    }

    if (event.notes) {
      const notes = document.createElement("span");
      notes.textContent = `Notes: ${event.notes}`;
      meta.appendChild(notes);
    }

    details.appendChild(title);
    details.appendChild(meta);

    const actions = document.createElement("div");
    actions.className = "event-actions";
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "icon-btn";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => removeEvent(dateKey, event.id));

    actions.appendChild(remove);

    item.appendChild(details);
    item.appendChild(actions);

    eventList.appendChild(item);
  });
}

function addEvent(eventData) {
  const dateKey = toDateKey(state.selected);
  const events = getEventsForDate(dateKey);
  events.push(eventData);
  state.events[dateKey] = events;
  saveEvents();
  renderCalendar();
  renderEvents();
}

function removeEvent(dateKey, eventId) {
  const events = getEventsForDate(dateKey).filter(
    (event) => event.id !== eventId,
  );
  if (events.length === 0) {
    delete state.events[dateKey];
  } else {
    state.events[dateKey] = events;
  }
  saveEvents();
  renderCalendar();
  renderEvents();
}

function handleFormSubmit(event) {
  event.preventDefault();
  const title = eventTitle.value.trim();
  if (!title) {
    return;
  }

  addEvent({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title,
    time: eventTime.value,
    location: eventLocation.value.trim(),
    notes: eventNotes.value.trim(),
  });

  eventForm.reset();
  eventTitle.focus();
}

document.getElementById("prevBtn").addEventListener("click", () => {
  const year = state.current.getFullYear();
  const month = state.current.getMonth();
  state.current = new Date(year, month - 1, 1);
  setSelectedDate(state.current);
});

document.getElementById("nextBtn").addEventListener("click", () => {
  const year = state.current.getFullYear();
  const month = state.current.getMonth();
  state.current = new Date(year, month + 1, 1);
  setSelectedDate(state.current);
});

document.getElementById("todayBtn").addEventListener("click", () => {
  const today = startOfDay(new Date());
  state.current = new Date(today.getFullYear(), today.getMonth(), 1);
  setSelectedDate(today);
});

eventForm.addEventListener("submit", handleFormSubmit);

renderCalendar();
renderEvents();
