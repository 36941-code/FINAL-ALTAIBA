/**
 * AL-TAIBA INTERNATIONAL TOURS & TRAVELS
 * Content & State Management Layer
 */

const AppData = {
  content: null,
  isLiveServer: false,

  async init() {
    try {
      // Try to fetch from live server API first
      const res = await fetch('/api/content');
      if (res.ok) {
        this.content = await res.json();
        this.isLiveServer = true;
        localStorage.setItem('altaiba_content_cache', JSON.stringify(this.content));
        return this.content;
      }
    } catch (e) {
      console.warn('Backend API not responding, falling back to cache or local json:', e);
    }

    // Try localStorage cache
    const cached = localStorage.getItem('altaiba_content_cache');
    if (cached) {
      try {
        this.content = JSON.parse(cached);
        return this.content;
      } catch (e) {
        console.error('Failed to parse cache', e);
      }
    }

    // Fallback directly to static data/content.json
    try {
      const res = await fetch('data/content.json');
      if (res.ok) {
        this.content = await res.json();
        return this.content;
      }
    } catch (e) {
      console.error('Failed to load static content.json', e);
    }

    return null;
  },

  getContent() {
    return this.content;
  },

  async saveContent(updatedData, authKey = 'altaiba786') {
    this.content = updatedData;
    localStorage.setItem('altaiba_content_cache', JSON.stringify(updatedData));

    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authKey}`
        },
        body: JSON.stringify({ authKey, data: updatedData })
      });
      if (res.ok) {
        return { success: true, message: 'Changes saved to server successfully.' };
      }
    } catch (e) {
      console.warn('Server save failed, changes saved to local browser storage only:', e);
    }

    return { success: true, message: 'Saved locally in browser storage.' };
  },

  async submitInquiry(inquiryData) {
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiryData)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('Inquiry submission API fallback:', e);
    }

    // Fallback: save to localStorage inquiries
    const cached = this.content || {};
    if (!Array.isArray(cached.inquiries)) cached.inquiries = [];
    cached.inquiries.unshift({
      id: Date.now(),
      dateSubmitted: new Date().toISOString(),
      ...inquiryData
    });
    localStorage.setItem('altaiba_content_cache', JSON.stringify(cached));
    return { success: true, message: 'Inquiry saved successfully.' };
  }
};

window.AppData = AppData;
