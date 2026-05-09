# 🚀 conflict-strike-tracker

> A real-time tracker for conflict-related strikes — because peace shouldn't have to wait for a news alert.

## 🚀 Overview

I built this during a weekend hackathon after reading the headline "Lebanon says Israeli strikes killed 39" and realizing that following ceasefire violations is still messy and confusing. This passion project aggregates publicly available strike reports and visualizes them on a simple, up-to-date dashboard. It's my small attempt to make conflict data a little more accessible.

## 📦 Installation

```bash
git clone https://github.com/your-username/conflict-strike-tracker.git
cd conflict-strike-tracker
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and you're good to go!

## 🛠️ Tech Stack

- **Next.js** (pages router, ISR for data freshness)
- **TypeScript** (type‑safe everything)
- **Tailwind CSS** (rapid UI without leaving HTML)
- **Leaflet** + **react-leaflet** (interactive map overlays)
- **Axios** (fetching data from open‑source conflict APIs)
- **date‑fns** (human‑readable timestamps)

## 📊 Features

- 🌍 Live map showing the latest reported strikes with popup details (location, date, source)
- 📈 Summary card: total strikes in the last 7 days, breakdown by region
- 🔍 Search / filter by country, date range, or strike type (airstrike, artillery, drone)
- 📰 News feed sidebar: linked reports from verified outlets
- 🕰️ Timeline view with hourly granularity for the most active periods
- 🏷️ Tag system for quick visual categorisation (military, civilian, infrastructure)
- ⚡ Built‑in refresh button – no manual reload needed

## 🔮 Future Work

- [ ] Add user accounts so analysts can tag strikes with custom notes
- [ ] Integrate satellite imagery verification via a third‑party API
- [ ] Implement AI‑powered sentiment analysis on news sources
- [ ] Auto‑translate Arabic, Hebrew, and French reports into English
- [ ] Add a heatmap layer to show conflict intensity over time
- [ ] Push notifications via Telegram or Discord when a new strike is logged
- [ ] Export filtered data as CSV / GeoJSON for researchers
- [ ] Collaboration mode with real‑time cursor presence (think Google Docs for strike spotters)
- [ ] Dark mode support with three distinct themes (because I couldn’t decide on one)
- [ ] Make the entire app run on a Raspberry Pi inside a hollowed‑out coconut (just for the challenge)

## 🤝 Contributing

Feel free to open an issue or a pull request – all contributions that respect the project’s data‑integrity guidelines are welcome!

## 📝 License

MIT

---

## About the developer

I’m a self‑taught developer with a strong passion for bridging technology and real‑world problems. I enjoy building clean, responsive interfaces that demonstrate strong technical fundamentals while keeping the user experience front and center. When I’m not coding, I’m probably reading about geopolitics or experimenting with new frameworks. This project is a testament to my ability to rapidly prototype and deliver a functional, meaningful application under tight time constraints. I look forward to hearing your feedback and continuing to grow as a developer.