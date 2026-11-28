/* hmax presentation helpers. Upstream storage keys and scenario IDs are retained. */
var HmaxLab = {
  profileForAlert: function(alert, original) {
    if (alert.id !== 'a002') return original;
    return {
      name: 'David Chen', title: 'Finance Director', department: 'Finance',
      location: 'Chicago, IL', office: 'Chicago HQ', manager: 'Chief Financial Officer',
      typical_hours: '8:00 AM to 6:00 PM CT, Monday to Friday',
      typical_systems: ['Microsoft 365', 'Exchange Online', 'SharePoint Finance'],
      typical_locations: ['Chicago HQ', 'Home (VPN)'],
      risk_indicators: ['Board reports', 'M&A pipeline documents', 'Employee compensation data'],
      clearance: 'Confidential', account_type: 'Finance user with sensitive document access',
      mfa_method: 'Microsoft Authenticator; legacy SMTP is outside the case MFA policy',
      notes: 'The prior legitimate login was from Chicago, 22 days before this event. That interval allows travel; investigate the unknown device and the subsequent mailbox activity.'
    };
  },
  renderSummary: function(alert) {
    var box = document.getElementById('hmax-alert-summary');
    if (!box) return;
    box.replaceChildren();
    var heading = document.createElement('h2');
    heading.textContent = 'Alert facts';
    box.appendChild(heading);
    var intro = document.createElement('p');
    intro.textContent = 'Check these details against the timeline. Expand the raw event when you need the full record.';
    box.appendChild(intro);
    var data = extractLogFields(alert.log);
    var facts = [
      ['Time', data.timestamp], ['Account', data.user || data.account || data.actor],
      ['Device', data.host || data.hostname || data.device || data.endpoint],
      ['Source IP', data.source_ip], ['Event', data.event]
    ];
    var list = document.createElement('dl');
    facts.forEach(function(fact) {
      if (!fact[1]) return;
      var pair = document.createElement('div');
      var label = document.createElement('dt'); label.textContent = fact[0];
      var value = document.createElement('dd'); value.textContent = fact[1];
      pair.append(label, value); list.appendChild(pair);
    });
    box.appendChild(list);
  }
};
document.addEventListener('DOMContentLoaded', function() {
  if (window.innerWidth < 900) {
    document.getElementById('sidebar').classList.add('collapsed');
    document.querySelector('main').classList.add('sidebar-hidden');
  }
  // Existing navigation was pointer-only; retain the handlers and add keyboard support.
  document.querySelectorAll('.nav-item, .modal-tab').forEach(function(el) {
    if (el.tagName === 'BUTTON') return;
    el.setAttribute('role', 'button'); el.tabIndex = 0;
    el.addEventListener('keydown', function(event) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); el.click(); }
    });
  });
});
