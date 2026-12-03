# AL-TAIBA INTERNATIONAL TOURS & TRAVELS — PREMIUM PILGRIMAGE WEB APPLICATION

A professional, spiritual, and high-fidelity web platform for **Al-Taiba International Tours & Travels**, specializing in **Hajj**, **Umrah**, **Islamic Tours**, and the exclusive **40 Madina Special Ziyarats**.

---

## 🌟 Brand & Visual Identity
- **Palette**: Deep Emerald Green (`#042e23`), Rich Islamic Green (`#064e3b`), Champagne Gold (`#c5a059`), Warm Ivory & Cream (`#fcfbf7`), and Charcoal Slate.
- **Typography**: Grand classical serif headings (`Cinzel`, `Amiri`) paired with modern sans-serif (`Plus Jakarta Sans`, `Outfit`).
- **Authentic Assets**:
  - Official **AL-TAIBA** brand logo.
  - Official **40 Madina Special Ziyarats** reference poster.
  - Verified WhatsApp (`+91 8310609566`) and Saudi Coordinator (`+966 596958470` — *Al-Haj Abdurrauf*).

---

## 🕌 Key Features & Architecture

### 1. Cinematic Hero & Sticky Navigation
- Sticky header with scroll transition (backdrop blur to ivory shadow).
- Fullscreen hero with atmospheric Holy Kaaba twilight imagery, subtle Islamic geometric patterns, and gold line animations.

### 2. Introduction & Services
- Brand statement: *"A Journey of Faith. A Journey of a Lifetime."*
- 6 editorial cards: **Hajj**, **Umrah**, **Ziyarat**, **Visa Assistance**, **Hotel Accommodation**, and **Transportation**.
- Interactive "View Details" modal for each service with full breakdown and direct WhatsApp inquiry link.

### 3. Large Editorial Sections (Umrah & Hajj)
- **Umrah — A Journey of Devotion**: Highlighting year-round departures, 4/5-star Haram proximity, scholar companionship, and seamless visa processing.
- **Hajj — Fulfill Your Sacred Journey**: Step-by-step guidance, Mina & Arafat logistics, Nusuk compliance, and dedicated medical support.

### 4. 40 Madina Special Ziyarats (Featured Highlight)
- Complete interactive transcription of all **40 historic places** from the official Al-Taiba poster:
  - *Historic Masjids* (Masjid Quba, Masjid Jum'ah, Masjid al-Fajr, Seven Mosques of Khandaq, Masjid Qiblatain, etc.)
  - *Blessed Wells* (Beere Ghars, Beere Ruma / Hazrat Usman RA, Beere Hakeem, etc.)
  - *Sahaba Residences & Gardens* (Salman Farsi RA, Kulthum ibn al-Hadam RA, Hazrat Jabir RA, Hazrat Fatima bint Hussain RA)
  - *Battlefield & Martyrs* (Mount Uhud, Hazrat Hamza RA resting place, Uhud Cave, King Fahd Quran Complex)
- Lightbox viewer to view and zoom the **Original Authentic Poster**.

### 5. Featured Packages & Custom Inquiry
- Filterable tabs: **ALL**, **UMRAH**, **HAJJ**, **ZIYARAT**.
- Package details modal with full day-by-day itineraries, inclusions, exclusions, and pre-filled WhatsApp links.
- 100% editable package architecture.

### 6. Trust Section & Journey Process
- Genuine trust pillars: Trusted Guidance, Handpicked Accommodations, Authentic Ziyarat Knowledge, Reliable AC Transit, and On-Ground Assistance.
- 6-step connected journey roadmap (01 to 06).

### 7. Gallery & Dignified Testimonials
- Curated photography grid with lightbox modal.
- Honest, dignified pilgrim feedback cards.

### 8. Dedicated Admin Management CMS (`/admin`)
- Accessible at [http://localhost:3000/admin](http://localhost:3000/admin) (Default password: `altaiba786`).
- Full CRUD operations for:
  - **Packages**: Add, edit, remove Umrah/Hajj/Ziyarat packages.
  - **40 Madina Ziyarats**: Update names, Arabic calligraphy, and historical notes.
  - **Gallery**: Add/remove images and category tags.
  - **Testimonials**: Add and edit reviews.
  - **Contact Info**: Modify verified phone numbers and WhatsApp greeting messages.
  - **Inquiries Inbox**: View all submitted customer forms in real-time.
  - **Backup & Restore**: Export/Import JSON database with 1 click.

---

## 🚀 Running Locally

```bash
# Install dependencies
npm install

# Start the web server
node server.js
```

- **Main Website**: [http://localhost:3000](http://localhost:3000)
- **Admin Portal**: [http://localhost:3000/admin](http://localhost:3000/admin) (Password: `altaiba786`)
