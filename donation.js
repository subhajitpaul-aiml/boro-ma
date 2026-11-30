/**
 * Boro Maa Naihati — Donation & Contribution Module
 * Interactive amount selection, accessible validation, duplicate-submission
 * prevention, safe placeholder payment display (no fake payments), and
 * bilingual reactivity via `boromaa:langchange`.
 */

(function () {
  'use strict';

  const CONFIG = window.SITE_CONFIG || {};
  const DONATION = CONFIG.donation || {};
  const DICT = window.I18N_DICTIONARY || {};

  let currentLang = localStorage.getItem('boromaa_lang') === 'bn' ? 'bn' : 'en';
  let activePayMethod = 'upi';
  let isSubmitting = false;

  const PILLAR_ICONS = {
    puja: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3c2 3.5 4.5 6 4.5 9a4.5 4.5 0 1 1-9 0c0-3 2.5-5.5 4.5-9z"/><path d="M5 19h14"/><path d="M7 22h10"/></svg>',
    seva: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V11l7-6 7 6v10"/><path d="M10 21v-5h4v5"/></svg>',
    welfare: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-4.5-9-9a5.2 5.2 0 0 1 9-5 5.2 5.2 0 0 1 9 5c-2 4.5-9 9-9 9z"/></svg>',
    devotional: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"/></svg>'
  };

  function tr(key) {
    return (DICT[currentLang] && DICT[currentLang][key]) || (DICT.en && DICT.en[key]) || key;
  }

  function pick(obj, enKey, bnKey) {
    return currentLang === 'bn' ? obj[bnKey] : obj[enKey];
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function renderPillars() {
    const grid = document.getElementById('contributionPillars');
    if (!grid || !Array.isArray(DONATION.categories)) return;
    grid.innerHTML = '';

    DONATION.categories.forEach((item) => {
      const card = createEl('article', 'pillar-card');
      const iconWrap = createEl('div', 'pillar-icon');
      iconWrap.innerHTML = PILLAR_ICONS[item.icon] || PILLAR_ICONS.puja;
      const title = createEl('h4', '', pick(item, 'titleEn', 'titleBn'));
      const desc = createEl('p', '', pick(item, 'descEn', 'descBn'));
      card.append(iconWrap, title, desc);
      grid.appendChild(card);
    });
  }

  function renderPaymentPanel() {
    const panel = document.getElementById('paymentDetailsPanel');
    if (!panel) return;
    const pay = DONATION.paymentMethods || {};
    panel.innerHTML = '';

    if (activePayMethod === 'upi') {
      const upi = pay.upi || {};
      const layout = createEl('div', 'upi-layout');
      const list = createEl('div', 'payment-detail-list');

      const rows = [
        [tr('donPayMethodLabel'), tr('donTabUpi')],
        [tr('donUpiIdLabel'), upi.upiIdPlaceholder || '[Editable: Official UPI ID]'],
        [tr('donAccHolderLabel'), upi.merchantPlaceholder || '[Editable: Official Trust Name]'],
        [tr('donPayStatusLabel'), tr('donPayStatusPending')]
      ];
      rows.forEach(([lbl, val]) => {
        const row = createEl('div', 'payment-detail-row');
        row.append(
          createEl('span', 'payment-detail-label', lbl),
          createEl('span', 'payment-detail-value', val)
        );
        list.appendChild(row);
      });

      const qrBox = createEl('div', 'qr-placeholder-box');
      qrBox.innerHTML = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2"/></svg>';
      qrBox.appendChild(createEl('span', '', upi.qrPlaceholder || tr('donQrPlaceholder')));

      layout.append(list, qrBox);
      panel.appendChild(layout);
      return;
    }

    const bank = activePayMethod === 'neft' ? (pay.neft || pay.bank || {}) : (pay.bank || {});
    const list = createEl('div', 'payment-detail-list');
    const rows = [
      [tr('donAccHolderLabel'), bank.accountHolder || '[Editable: Official Account Holder Name]'],
      [tr('donBankNameLabel'), bank.bankName || '[Editable: Official Bank Name]'],
      [tr('donAccNumberLabel'), bank.accountNumber || '[Editable: Official Account Number]'],
      [tr('donIfscLabel'), bank.ifscCode || '[Editable: Official IFSC Code]'],
      [tr('donBranchLabel'), bank.branchName || '[Editable: Official Branch Name]']
    ];
    if (activePayMethod === 'neft') {
      rows.push([tr('donTransferModeLabel'), tr('donTabNeft')]);
    }

    rows.forEach(([lbl, val]) => {
      const row = createEl('div', 'payment-detail-row');
      row.append(
        createEl('span', 'payment-detail-label', lbl),
        createEl('span', 'payment-detail-value', val)
      );
      list.appendChild(row);
    });
    panel.appendChild(list);
  }

  function renderBenefits() {
    const listEl = document.getElementById('donationBenefitsList');
    if (!listEl || !Array.isArray(DONATION.benefits)) return;
    listEl.innerHTML = '';

    DONATION.benefits.forEach((b) => {
      const li = createEl('li', 'benefit-item');
      const icon = createEl('span', 'benefit-icon', '✦');
      icon.setAttribute('aria-hidden', 'true');
      const copy = createEl('div');
      copy.append(
        createEl('h4', '', pick(b, 'titleEn', 'titleBn')),
        createEl('p', '', pick(b, 'descEn', 'descBn'))
      );
      li.append(icon, copy);
      listEl.appendChild(li);
    });
  }

  function updatePlaceholders() {
    const nameEl = document.getElementById('donName');
    const mobileEl = document.getElementById('donMobile');
    const emailEl = document.getElementById('donEmail');
    const msgEl = document.getElementById('donMessage');
    if (nameEl) nameEl.placeholder = tr('donNamePh');
    if (mobileEl) mobileEl.placeholder = tr('donMobilePh');
    if (emailEl) emailEl.placeholder = tr('donEmailPh');
    if (msgEl) msgEl.placeholder = tr('donMessagePh');
  }

  function syncPresetHighlight(valueNum) {
    document.querySelectorAll('.amount-btn').forEach((btn) => {
      const preset = Number(btn.getAttribute('data-amount'));
      const active = preset === valueNum;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function initAmountPresets() {
    const amountInput = document.getElementById('donAmount');
    if (!amountInput) return;

    document.querySelectorAll('.amount-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-amount');
        amountInput.value = val;
        syncPresetHighlight(Number(val));
        clearFieldError(amountInput, 'donAmountError');
      });
    });

    amountInput.addEventListener('input', () => {
      syncPresetHighlight(Number(amountInput.value));
    });
  }

  function initPaymentTabs() {
    document.querySelectorAll('[data-pay-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        activePayMethod = tab.getAttribute('data-pay-tab');
        document.querySelectorAll('[data-pay-tab]').forEach((b) => {
          const active = b === tab;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderPaymentPanel();
      });
    });
  }

  function setFieldError(input, errorId, message) {
    if (input) input.setAttribute('aria-invalid', 'true');
    const err = document.getElementById(errorId);
    if (err) err.textContent = message;
  }

  function clearFieldError(input, errorId) {
    if (input) input.removeAttribute('aria-invalid');
    const err = document.getElementById(errorId);
    if (err) err.textContent = '';
  }

  function validateDonationForm() {
    const nameEl = document.getElementById('donName');
    const mobileEl = document.getElementById('donMobile');
    const emailEl = document.getElementById('donEmail');
    const amountEl = document.getElementById('donAmount');
    const messageEl = document.getElementById('donMessage');

    const name = nameEl ? nameEl.value.trim() : '';
    const mobileRaw = mobileEl ? mobileEl.value.trim() : '';
    const email = emailEl ? emailEl.value.trim() : '';
    const amount = amountEl ? Number(amountEl.value) : 0;
    const message = messageEl ? messageEl.value.trim() : '';

    let valid = true;

    if (name.length < 2) {
      setFieldError(nameEl, 'donNameError', tr('donErrName'));
      valid = false;
    } else {
      clearFieldError(nameEl, 'donNameError');
    }

    // Accepts 10-digit Indian mobile numbers (with optional +91 / 0 / spaces / hyphens)
    const digitsOnly = mobileRaw.replace(/[\s\-()]/g, '').replace(/^(\+91|91|0)/, '');
    if (!/^[6-9]\d{9}$/.test(digitsOnly)) {
      setFieldError(mobileEl, 'donMobileError', tr('donErrMobile'));
      valid = false;
    } else {
      clearFieldError(mobileEl, 'donMobileError');
    }

    // Validate email only if provided
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setFieldError(emailEl, 'donEmailError', tr('donErrEmail'));
      valid = false;
    } else {
      clearFieldError(emailEl, 'donEmailError');
    }

    if (!Number.isFinite(amount) || amount < 1) {
      setFieldError(amountEl, 'donAmountError', tr('donErrAmount'));
      valid = false;
    } else {
      clearFieldError(amountEl, 'donAmountError');
    }

    return { valid, data: { name, mobile: mobileRaw, email, amount, message } };
  }

  function setSubmittingState(loading) {
    isSubmitting = loading;
    const btn = document.getElementById('donSubmitBtn');
    const btnText = document.getElementById('donSubmitText');
    const spinner = document.getElementById('donSubmitSpinner');
    if (btn) btn.disabled = loading;
    if (spinner) spinner.classList.toggle('hidden', !loading);
    if (btnText) btnText.textContent = loading ? tr('donBtnProcessing') : tr('donBtnProceed');
  }

  function buildWhatsAppMessage(data) {
    const emailDisplay = data.email || 'Not provided';
    const messageDisplay = data.message || 'None';
    const formattedAmount = data.amount.toLocaleString('en-IN');

    return [
      'Hello Boro Maa Naihati Team! 🙏',
      '',
      'I would like to make a contribution towards Boro Maa Naihati.',
      '',
      'My Details:',
      '',
      `👤 Name: ${data.name}`,
      `📱 Mobile: ${data.mobile}`,
      `📧 Email: ${emailDisplay}`,
      `💰 Contribution Amount: ₹${formattedAmount}`,
      '',
      `📝 Message: ${messageDisplay}`,
      '',
      'Please guide me through the official contribution/payment process.',
      '',
      'জয় বড়োমা! 🙏'
    ].join('\n');
  }

  function showWhatsAppResult(data, waUrl, opened) {
    const panel = document.getElementById('donationResultPanel');
    if (!panel) return;
    panel.innerHTML = '';

    const heading = createEl('h4', '', tr(opened ? 'donWaOpenedTitle' : 'donWaBlockedTitle'));
    const body = createEl('p', '', tr(opened ? 'donWaOpenedBody' : 'donWaBlockedBody'));

    const link = createEl('a', 'wa-fallback-link', tr('donWaOpenManual'));
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    const emailNote = data.email ? ` • ${data.email}` : '';
    const summary = createEl(
      'div',
      'donation-result-summary',
      `${tr('donSummaryLabel')}: ${data.name} • ${data.mobile}${emailNote} • ₹${data.amount.toLocaleString('en-IN')}`
    );

    panel.append(heading, body, link, summary);
    panel.classList.remove('hidden');
  }

  function initDonationForm() {
    const form = document.getElementById('donationForm');
    if (!form) return;

    // Clear field errors on user input
    [
      ['donName', 'donNameError'],
      ['donMobile', 'donMobileError'],
      ['donEmail', 'donEmailError'],
      ['donAmount', 'donAmountError']
    ].forEach(([fieldId, errId]) => {
      const el = document.getElementById(fieldId);
      el?.addEventListener('input', () => clearFieldError(el, errId));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const { valid, data } = validateDonationForm();
      if (!valid) return;

      setSubmittingState(true);

      const waNumber = String(DONATION.whatsappNumber || '917003193494').replace(/\D/g, '');
      const waMessage = buildWhatsAppMessage(data);
      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

      // Open synchronously inside user gesture so browsers do not block the popup
      let opened = false;
      try {
        const waWindow = window.open(waUrl, '_blank', 'noopener,noreferrer');
        opened = Boolean(waWindow);
      } catch {
        opened = false;
      }

      showWhatsAppResult(data, waUrl, opened);

      setTimeout(() => {
        setSubmittingState(false);
      }, 900);
    });
  }

  function refreshAll() {
    renderPillars();
    renderPaymentPanel();
    renderBenefits();
    updatePlaceholders();
    const btnText = document.getElementById('donSubmitText');
    if (btnText && !isSubmitting) btnText.textContent = tr('donBtnProceed');
  }

  document.addEventListener('DOMContentLoaded', () => {
    currentLang = document.documentElement.getAttribute('data-lang') === 'bn' ? 'bn' : 'en';
    initAmountPresets();
    initPaymentTabs();
    initDonationForm();
    refreshAll();
  });

  window.addEventListener('boromaa:langchange', (e) => {
    currentLang = e.detail?.lang === 'bn' ? 'bn' : 'en';
    refreshAll();
  });
})();
