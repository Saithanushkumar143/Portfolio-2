import { resumeData } from '../resume-data.js';

export function initChatbot() {
  const container = document.createElement('div');
  container.id = 'naina-chatbot-container';
  document.body.appendChild(container);

  // HTML Structure for Chatbot
  container.innerHTML = `
    <!-- Floating Chat Trigger Button -->
    <button id="chatbot-trigger" class="chatbot-trigger" aria-label="Chat with Naina">
      <div class="chatbot-pulse"></div>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
      <span class="trigger-label">Chat with Naina</span>
    </button>

    <!-- Chat Drawer -->
    <div id="chatbot-drawer" class="chatbot-drawer hidden">
      <div class="chatbot-header">
        <div class="header-info">
          <div class="avatar-pulsing"></div>
          <div>
            <h3>Naina AI</h3>
            <p>Portfolio Assistant • Online</p>
          </div>
        </div>
        <button id="chatbot-close" class="chatbot-close" aria-label="Close Chat">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      <div id="chatbot-messages" class="chatbot-messages">
        <div class="message bot-message">
          <div class="message-content">
            Hi! I am <strong>Naina</strong>, YEGOTI SAI THANUSH KUMAR's AI assistant. 🤖✨
            <br><br>
            I can tell you about Sai's Python & full-stack apps, <strong>n8n automation workflows</strong>, internships, certifications, leadership roles, and skills. How can I help you today?
          </div>
        </div>
      </div>

      <div class="chatbot-suggestions">
        <button class="suggest-btn" data-query="who">Who is Sai?</button>
        <button class="suggest-btn" data-query="skills">Skills</button>
        <button class="suggest-btn" data-query="n8n">NAINA & n8n</button>
        <button class="suggest-btn" data-query="chronic">Chronic Disease App</button>
        <button class="suggest-btn" data-query="certifications">Certifications</button>
        <button class="suggest-btn" data-query="contact">Contact & GitHub</button>
      </div>

      <form id="chatbot-form" class="chatbot-input-area">
        <input type="text" id="chatbot-input" placeholder="Ask Naina something..." autocomplete="off" required>
        <button type="submit" class="send-btn" aria-label="Send message">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </form>
    </div>
  `;

  const trigger = document.getElementById('chatbot-trigger');
  const drawer = document.getElementById('chatbot-drawer');
  const closeBtn = document.getElementById('chatbot-close');
  const form = document.getElementById('chatbot-form');
  const input = document.getElementById('chatbot-input');
  const messagesContainer = document.getElementById('chatbot-messages');
  const suggestions = document.querySelectorAll('.suggest-btn');

  // Toggle Drawer Open/Close
  trigger.addEventListener('click', () => {
    drawer.classList.toggle('hidden');
    drawer.classList.toggle('active');
    if (!drawer.classList.contains('hidden')) {
      input.focus();
      trigger.classList.add('drawer-open');
    } else {
      trigger.classList.remove('drawer-open');
    }
  });

  closeBtn.addEventListener('click', () => {
    drawer.classList.add('hidden');
    drawer.classList.remove('active');
    trigger.classList.remove('drawer-open');
  });

  // Handle Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = input.value.trim();
    if (!query) return;

    addUserMessage(query);
    input.value = '';
    
    // Simulate thinking/typing animation
    showTypingIndicator();

    setTimeout(() => {
      removeTypingIndicator();
      const response = generateAIResponse(query);
      addBotMessage(response);
    }, 850);
  });

  // Handle Quick Suggestions
  suggestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const query = btn.textContent;
      addUserMessage(query);
      showTypingIndicator();
      
      setTimeout(() => {
        removeTypingIndicator();
        const response = generateAIResponse(btn.getAttribute('data-query'));
        addBotMessage(response);
      }, 700);
    });
  });

  function addUserMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'message user-message';
    msg.innerHTML = `<div class="message-content">${escapeHTML(text)}</div>`;
    messagesContainer.appendChild(msg);
    scrollToBottom();
  }

  function addBotMessage(htmlContent) {
    const msg = document.createElement('div');
    msg.className = 'message bot-message';
    msg.innerHTML = `<div class="message-content">${htmlContent}</div>`;
    messagesContainer.appendChild(msg);
    scrollToBottom();
  }

  function showTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.id = 'chatbot-typing-indicator';
    indicator.className = 'message bot-message typing-indicator';
    indicator.innerHTML = `
      <div class="message-content">
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      </div>
    `;
    messagesContainer.appendChild(indicator);
    scrollToBottom();
  }

  function removeTypingIndicator() {
    const indicator = document.getElementById('chatbot-typing-indicator');
    if (indicator) indicator.remove();
  }

  function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }

  // Response Generation based on local NLP rules
  function generateAIResponse(query) {
    const q = query.toLowerCase();

    // 1. Who is Sai?
    if (q.includes('who') || q.includes('about') || q.includes('profile') || q === 'who is sai?') {
      return `
        <strong>YEGOTI SAI THANUSH KUMAR</strong> is a motivated B.Tech (IoT) student (2023 – 2027, <strong>CGPA 8.68/10</strong>) at Seshadri Rao Gudlavalleru Engineering College.
        <br><br>
        He works as a <strong>Python, Software, AI & Automation Developer</strong> building API-driven apps with Flask, MongoDB, Supabase, Gemini & Groq LLMs, <strong>n8n automation workflows</strong>, and <strong>Computer Vision</strong>. He also serves as <strong>President</strong> of PATRIOT, the IoT student association!
        <br><br>
        <strong>Languages:</strong> ${resumeData.personalInfo.languages.join(', ')}
      `;
    }

    // 2. n8n and NAINA Assistant project
    if (q.includes('n8n') || q.includes('naina') || q.includes('automation') || q.includes('agent')) {
      const nainaProj = resumeData.projects.find(p => p.title.includes('NAINA'));
      return `
        🤖 <strong>${nainaProj.title} (${nainaProj.highlight})</strong>:
        <br><br>
        ${nainaProj.desc}
        <br><br>
        <strong>Tech Stack:</strong> ${nainaProj.tags.map(t => `<span class="badge">${t}</span>`).join(' ')}
      `;
    }

    // 3. Smart Pilgrimage System
    if (q.includes('pilgrimage') || q.includes('sih') || q.includes('crowd') || q.includes('management') || q.includes('smart pilgrimage')) {
      const sihProj = resumeData.projects.find(p => p.title.includes('Pilgrimage'));
      return `
        🚀 <strong>${sihProj.title} (${sihProj.highlight})</strong>:
        <br><br>
        ${sihProj.desc}
        <br><br>
        <strong>Tech Stack:</strong> ${sihProj.tags.map(t => `<span class="badge">${t}</span>`).join(' ')}
      `;
    }

    // 4. BankEye 360
    if (q.includes('bank') || q.includes('bankeye') || q.includes('security') || q.includes('msme') || q.includes('lockdown')) {
      const bankProj = resumeData.projects.find(p => p.title.includes('BankEye'));
      return `
        🛡️ <strong>${bankProj.title} (${bankProj.highlight})</strong>:
        <br><br>
        ${bankProj.desc}
        <br><br>
        <strong>Tech Stack:</strong> ${bankProj.tags.map(t => `<span class="badge">${t}</span>`).join(' ')}
      `;
    }

    // 5. Leadership & Internships
    if (q.includes('president') || q.includes('leadership') || q.includes('club') || q.includes('patriot') || q.includes('iete') || q.includes('gdsc') || q.includes('intern') || q.includes('smartbridge') || q.includes('vlsi')) {
      return `
        👑 <strong>Internships & Leadership Roles:</strong>
        <ul>
          <li><strong>AI & ML Intern (SmartBridge)</strong> [2026]: ML workflows & AI/ML applications using Google Cloud & Salesforce Trailhead.</li>
          <li><strong>President (PATRIOT – SRGEC)</strong> [Apr 2026 – Present]: Leading the IoT student association, workshops & hackathons.</li>
          <li><strong>Vice President (IETE Student Forum)</strong> [Mar 2025 – Mar 2026]: Led technical activities & student engagement.</li>
          <li><strong>AI/ML Team Member (GDSC – SRGEC)</strong> [Dec 2024 – Sep 2025]: Collaborated on ML bootcamps & AI workflows.</li>
          <li><strong>Executive Member (IETE Student Forum)</strong> [Aug 2024 – Mar 2025]: Coordinated seminars & technical events.</li>
          <li><strong>VLSI Design Intern (Skill Dzire)</strong> [2024 Summer]: Verilog HDL, digital logic design & FPGA simulation.</li>
        </ul>
      `;
    }

    // 5b. Chronic Disease Forecasting System
    if (q.includes('chronic') || q.includes('disease') || q.includes('forecast') || q.includes('prophet') || q.includes('streamlit')) {
      const cProj = resumeData.projects.find(p => p.title.includes('Chronic Disease'));
      return `
        📊 <strong>${cProj.title}</strong>:
        <br><br>
        ${cProj.desc}
        <br><br>
        💻 <a href="${cProj.github}" target="_blank" rel="noopener noreferrer" class="chat-link">View on GitHub</a>
      `;
    }

    // 5c. JARVIS & AURA UX
    if (q.includes('jarvis') || q.includes('aura') || q.includes('template')) {
      const jProj = resumeData.projects.find(p => p.title.includes('J.A.R.V.I.S.'));
      return `
        🎙️ <strong>${jProj.title}</strong>:
        <br><br>
        ${jProj.desc}
        <br><br>
        🌐 <a href="${jProj.link}" target="_blank" rel="noopener noreferrer" class="chat-link">Visit AURA UX (auraux.vercel.app)</a>
      `;
    }

    // 5d. Certifications & Achievements
    if (q.includes('cert') || q.includes('sap') || q.includes('abap') || q.includes('award') || q.includes('achieve') || q.includes('bootcamp') || q.includes('tensorflow')) {
      return `
        🏆 <strong>Certifications & Achievements:</strong>
        <ul>
          ${resumeData.certifications.map(c => `<li><strong>${c.title}</strong> — ${c.issuer} (${c.date})</li>`).join('')}
        </ul>
      `;
    }

    // 6. KurukshetraMind
    if (q.includes('kurukshetra') || q.includes('mahabharata') || q.includes('wisdom') || q.includes('philosophy')) {
      const kProj = resumeData.projects.find(p => p.title.includes('Kurukshetra'));
      return `
        🕉️ <strong>${kProj.title}</strong>:
        <br><br>
        ${kProj.desc}
        <br><br>
        🌐 <a href="${kProj.link}" target="_blank" rel="noopener noreferrer" class="chat-link">Live Demo</a> &bull;
        💻 <a href="${kProj.github}" target="_blank" rel="noopener noreferrer" class="chat-link">GitHub Repo</a>
      `;
    }

    // 7. Skills & Python (No percentages!)
    if (q.includes('skill') || q.includes('python') || q.includes('prompt') || q.includes('languages') || q.includes('coding') || q.includes('tech') || q.includes('stack')) {
      return `
        💻 <strong>Sai's Technical Skills:</strong>
        <ul>
          <li><strong>Programming:</strong> ${resumeData.skills.programming.join(', ')}</li>
          <li><strong>Web & Backend:</strong> ${resumeData.skills.webAndBackend.join(', ')}</li>
          <li><strong>Databases:</strong> ${resumeData.skills.databases.join(', ')}</li>
          <li><strong>AI & Data:</strong> ${resumeData.skills.aiAndData.join(', ')}</li>
          <li><strong>Automation:</strong> ${resumeData.skills.automation.join(', ')}</li>
          <li><strong>Tools & Deployment:</strong> ${resumeData.skills.tools.join(', ')}</li>
        </ul>
      `;
    }

    // 8. Education
    if (q.includes('education') || q.includes('college') || q.includes('btech') || q.includes('gudlavalleru') || q.includes('cgpa') || q.includes('school')) {
      return `
        🎓 <strong>Sai's Academic Foundation:</strong>
        <br><br>
        🏫 <strong>B.Tech – Internet of Things (2023 – 2027):</strong><br>
        Seshadri Rao Gudlavalleru Engineering College | CGPA: <strong>8.68/10</strong>
        <br><br>
        🏫 <strong>Intermediate – MPC (2021 – 2023):</strong><br>
        Narayana Junior College, Visakhapatnam | Grade: <strong>94%</strong>
        <br><br>
        🏫 <strong>SSC Class X (2021):</strong><br>
        Holy Cross EM School, Seethanagaram | Grade: <strong>98%</strong>
      `;
    }

    // 9. Contact / Hire
    if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('phone') || q.includes('reach') || q.includes('message') || q.includes('instagram') || q.includes('linkedin') || q.includes('github') || q.includes('social') || q.includes('portfolio')) {
      return `
        🤝 <strong>Let's connect!</strong>
        <br><br>
        📧 <strong>Email:</strong> <a href="mailto:${resumeData.personalInfo.email}" class="chat-link">${resumeData.personalInfo.email}</a>
        <br>
        📞 <strong>Phone:</strong> ${resumeData.personalInfo.phone}
        <br>
        📍 <strong>Location:</strong> ${resumeData.personalInfo.location}
        <br><br>
        💻 <strong>GitHub:</strong> <a href="${resumeData.personalInfo.github}" target="_blank" rel="noopener noreferrer" class="chat-link">github.com/Saithanushkumar143</a>
        <br>
        💼 <strong>LinkedIn:</strong> <a href="${resumeData.personalInfo.linkedin}" target="_blank" rel="noopener noreferrer" class="chat-link">View Professional Profile</a>
        <br>
        🌐 <strong>Portfolio:</strong> <a href="${resumeData.personalInfo.website}" target="_blank" rel="noopener noreferrer" class="chat-link">saithanushkumarportfolio2.netlify.app</a>
        <br>
        📸 <strong>Instagram:</strong> <a href="${resumeData.personalInfo.instagram}" target="_blank" rel="noopener noreferrer" class="chat-link">@user_thanush</a>
        <br><br>
        You can also leave a message using the <strong>Contact Form</strong> on the page!
      `;
    }

    // 10. Greeting
    if (q.includes('hi') || q.includes('hello') || q.includes('hey') || q.includes('greetings') || q.includes('hola')) {
      return `
        Hello there! 😊 How can I help you explore YEGOTI SAI THANUSH KUMAR's portfolio today?
      `;
    }

    // 11. Default / Fallback
    return `
      I'm not fully sure about "${escapeHTML(query)}", but here are a few things you can ask me:
      <br><br>
      • "What is his <strong>B.Tech CGPA</strong>?"
      <br>
      • "Tell me about his <strong>technical skills</strong>"
      <br>
      • "What is the <strong>Chronic Disease Forecasting System</strong>?"
      <br>
      • "Tell me about his <strong>certifications & achievements</strong>"
      <br>
      • "What is his <strong>GitHub</strong> or how can I <strong>contact</strong> him?"
    `;
  }
}
