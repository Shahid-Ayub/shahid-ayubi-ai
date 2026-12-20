(function () {
  'use strict';

  const header = document.getElementById('site-header');
  const nav = document.getElementById('nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const menuToggle = document.getElementById('menu-toggle');
  const themeToggle = document.getElementById('theme-toggle');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky header border on scroll
  const handleScroll = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Theme toggle
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const next = isDark ? 'light' : 'dark';
      if (next === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem('theme', next);
      } catch (_) {}
    });
  }

  // Mobile menu
  const closeMenu = () => {
    if (!nav || !menuToggle) return;
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    navLinks.forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // Scroll reveal animation
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Active nav highlighting
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  // Interactive Hero Pipeline Blueprint
  const pipelines = {
    lead: {
      label: 'speed-to-lead',
      steps: [
        { idx: '01', title: 'Webhook Capture', desc: 'Inbound form, email, or DM received', tag: 'Trigger' },
        { idx: '02', title: 'LLM Qualification', desc: 'Score intent, extract details & draft reply', tag: 'AI Agent', highlight: true },
        { idx: '03', title: 'Calendar & Reply', desc: 'Instant personalized email + booking link', tag: 'Action' },
        { idx: '04', title: 'CRM / Sheets Log', desc: 'Structured lead record synced automatically', tag: 'Sync' }
      ]
    },
    content: {
      label: 'linkedin-engine',
      steps: [
        { idx: '01', title: 'Topic Input', desc: 'Trending AI or industry topic selected', tag: 'Trigger' },
        { idx: '02', title: 'Post Generator', desc: 'Clear explanation & hook written by LLM', tag: 'AI Agent', highlight: true },
        { idx: '03', title: 'Visual Asset', desc: 'Branded visual or diagram paired to post', tag: 'Media' },
        { idx: '04', title: 'LinkedIn Publish', desc: 'Queued and posted to your profile', tag: 'Publish' }
      ]
    },
    onboard: {
      label: 'client-onboarding',
      steps: [
        { idx: '01', title: 'Contract or Payment', desc: 'Triggered the moment a client signs', tag: 'Trigger' },
        { idx: '02', title: 'Workspace Setup', desc: 'Drive folders & Slack channel created', tag: 'Provision' },
        { idx: '03', title: 'Task Board Sync', desc: 'Starter milestones pushed to Notion', tag: 'Organize', highlight: true },
        { idx: '04', title: 'Welcome Email', desc: 'Personalized kick-off guide delivered', tag: 'Action' }
      ]
    }
  };

  const pipelineTabs = document.querySelectorAll('.pipeline-tab');
  const pipelineStepsEl = document.getElementById('pipeline-steps');
  const pipelineStatusEl = document.getElementById('pipeline-status');

  const renderPipeline = (key) => {
    const data = pipelines[key];
    if (!data || !pipelineStepsEl) return;
    if (pipelineStatusEl) pipelineStatusEl.textContent = data.label;
    pipelineStepsEl.innerHTML = data.steps
      .map(
        (step) => `
        <li class="pipeline-step${step.highlight ? ' is-highlight' : ''}">
          <span class="step-index">${step.idx}</span>
          <div class="step-body">
            <strong>${step.title}</strong>
            <span>${step.desc}</span>
          </div>
          <span class="step-tag">${step.tag}</span>
        </li>`
      )
      .join('');
  };

  pipelineTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      pipelineTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderPipeline(tab.dataset.pipeline);
    });
  });

  // Project category filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(/\s+/);
        const match = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  // Shared clipboard helper
  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const input = document.createElement('textarea');
      input.value = text;
      input.setAttribute('readonly', '');
      input.style.position = 'absolute';
      input.style.left = '-9999px';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
  };

  // Interactive Services selection & pre-filled email inquiry
  const RECIPIENT_EMAIL = 'shahidayubi5218@gmail.com';
  const serviceCards = Array.from(document.querySelectorAll('.service-card'));
  const inquiryChips = Array.from(document.querySelectorAll('.inquiry-chip'));
  const selectionBar = document.getElementById('service-selection-bar');
  const selectionCount = document.getElementById('selection-count');
  const selectionSummary = document.getElementById('selection-summary');
  const inquiryForm = document.getElementById('inquiry-form');
  const inquiryName = document.getElementById('inquiry-name');
  const inquiryEmail = document.getElementById('inquiry-email');
  const inquiryNote = document.getElementById('inquiry-note');
  const inquiryFeedback = document.getElementById('inquiry-feedback');
  const copyInquiryBtn = document.getElementById('copy-inquiry-btn');
  const copyInquiryLabel = document.getElementById('copy-inquiry-label');

  const selectedServices = new Set();

  const syncServiceUI = () => {
    const list = Array.from(selectedServices);
    serviceCards.forEach((card) => {
      const isSelected = selectedServices.has(card.dataset.service);
      card.setAttribute('aria-pressed', String(isSelected));
      const stateEl = card.querySelector('.service-state');
      if (stateEl) stateEl.textContent = isSelected ? 'Selected' : 'Select';
    });

    inquiryChips.forEach((chip) => {
      const isSelected = selectedServices.has(chip.dataset.service);
      chip.setAttribute('aria-pressed', String(isSelected));
    });

    if (selectionBar) {
      selectionBar.classList.toggle('has-selection', list.length > 0);
    }

    if (selectionCount && selectionSummary) {
      if (list.length === 0) {
        selectionCount.textContent = '0 services selected';
        selectionSummary.textContent = 'Tap any service card above to include it in your email.';
      } else if (list.length === 1) {
        selectionCount.textContent = '1 service selected';
        selectionSummary.textContent = list[0];
      } else {
        selectionCount.textContent = `${list.length} services selected`;
        selectionSummary.textContent = list.join(' · ');
      }
    }
  };

  const toggleService = (serviceName) => {
    if (!serviceName) return;
    if (selectedServices.has(serviceName)) {
      selectedServices.delete(serviceName);
    } else {
      selectedServices.add(serviceName);
    }
    syncServiceUI();
  };

  serviceCards.forEach((card) => {
    card.addEventListener('click', () => toggleService(card.dataset.service));
  });

  inquiryChips.forEach((chip) => {
    chip.addEventListener('click', () => toggleService(chip.dataset.service));
  });

  const buildInquiry = () => {
    const services = Array.from(selectedServices);
    const name = inquiryName ? inquiryName.value.trim() : '';
    const replyEmail = inquiryEmail ? inquiryEmail.value.trim() : '';
    const note = inquiryNote ? inquiryNote.value.trim() : '';

    const subject =
      services.length > 0
        ? `Service Inquiry: ${services.join(', ')}`
        : 'AI Automation Inquiry';

    const lines = [
      'Hi Shahid,',
      '',
      services.length > 0
        ? `I'm interested in the following service${services.length > 1 ? 's' : ''}:`
        : "I'd love to discuss automating a workflow for my team.",
      ...services.map((s) => `- ${s}`),
      ''
    ];

    if (note) {
      lines.push('Project details:');
      lines.push(note);
      lines.push('');
    } else if (services.length > 0) {
      lines.push('Here is what I would like to automate: [share a brief note]');
      lines.push('');
    }

    if (name || replyEmail) {
      lines.push('Best regards,');
      if (name) lines.push(name);
      if (replyEmail) lines.push(`Reply-to: ${replyEmail}`);
    } else {
      lines.push('Best regards,');
    }

    return { subject, body: lines.join('\n') };
  };

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { subject, body } = buildInquiry();
      const mailto = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;

      if (inquiryFeedback) {
        inquiryFeedback.innerHTML =
          `Email draft opened for <strong>${RECIPIENT_EMAIL}</strong>. No email app? Click <strong>Copy inquiry</strong> and paste it into Gmail or LinkedIn.`;
      }
    });
  }

  if (copyInquiryBtn && copyInquiryLabel) {
    let inquiryTimer;
    copyInquiryBtn.addEventListener('click', async () => {
      const { subject, body } = buildInquiry();
      const fullText = `To: ${RECIPIENT_EMAIL}\nSubject: ${subject}\n\n${body}`;
      await copyText(fullText);
      copyInquiryBtn.classList.add('is-copied');
      copyInquiryLabel.textContent = 'Copied!';
      if (inquiryFeedback) {
        inquiryFeedback.innerHTML =
          `Inquiry copied — paste it straight into Gmail, LinkedIn, or WhatsApp.`;
      }
      clearTimeout(inquiryTimer);
      inquiryTimer = setTimeout(() => {
        copyInquiryBtn.classList.remove('is-copied');
        copyInquiryLabel.textContent = 'Copy inquiry';
      }, 2400);
    });
  }

  // Interactive Demo Video Chapters
  const demoVideo = document.getElementById('demo-video');
  const chapterButtons = Array.from(document.querySelectorAll('.chapter-btn'));
  const requestDemoBtn = document.getElementById('request-demo-service');

  const setActiveChapter = (activeBtn) => {
    chapterButtons.forEach((btn) => btn.classList.toggle('is-active', btn === activeBtn));
  };

  if (demoVideo && chapterButtons.length) {
    chapterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetTime = Number(btn.dataset.time) || 0;
        setActiveChapter(btn);
        const seekAndPlay = () => {
          try {
            demoVideo.currentTime = targetTime;
          } catch (_) {}
          const playPromise = demoVideo.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
          }
        };

        if (demoVideo.readyState >= 1) {
          seekAndPlay();
        } else {
          demoVideo.addEventListener('loadedmetadata', seekAndPlay, { once: true });
          demoVideo.load();
        }
      });
    });

    demoVideo.addEventListener('timeupdate', () => {
      const current = demoVideo.currentTime;
      let active = chapterButtons[0];
      for (const btn of chapterButtons) {
        if (current >= (Number(btn.dataset.time) || 0) - 0.25) {
          active = btn;
        }
      }
      setActiveChapter(active);
    });
  }

  if (requestDemoBtn) {
    requestDemoBtn.addEventListener('click', () => {
      selectedServices.add('LinkedIn Content Engine');
      syncServiceUI();
    });
  }

  // Copy email link
  const copyBtn = document.getElementById('copy-email');
  const copyLabel = document.getElementById('copy-email-label');

  if (copyBtn && copyLabel) {
    let resetTimer;
    const defaultLabel = copyLabel.textContent;
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || RECIPIENT_EMAIL;
      await copyText(email);
      copyBtn.classList.add('is-copied');
      copyLabel.textContent = 'Copied email!';
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        copyLabel.textContent = defaultLabel;
      }, 2200);
    });
  }
})();
