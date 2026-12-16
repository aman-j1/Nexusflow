// -------------------- SELF-CONTAINED INLINE SVG ICON SYSTEM --------------------
    const SVG_ICONS = {
      'layers': '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
      'pie-chart': '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
      'list-checks': '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
      'calendar': '<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
      'calendar-plus': '<path d="M8 2v4"/><path d="M16 2v4"/><path d="M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"/><path d="M3 10h18"/><path d="M16 19h6"/><path d="M19 16v6"/>',
      'stopwatch': '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M10 2h4"/>',
      'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
      'plus': '<line x1="12" x2="12" y1="5" y2="19"/><line x1="5" x2="19" y1="12" y2="12"/>',
      'x': '<line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/>',
      'menu': '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
      'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
      'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
      'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
      'folder': '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
      'folder-plus': '<path d="M12 10v6"/><path d="M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
      'bell': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
      'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
      'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
      'rocket': '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
      'sparkles': '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
      'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
      'check': '<polyline points="20 6 9 17 4 12"/>',
      'loader': '<line x1="12" x2="12" y1="2" y2="6"/><line x1="12" x2="12" y1="18" y2="22"/><line x1="4.93" x2="7.76" y1="4.93" y2="7.76"/><line x1="16.24" x2="19.07" y1="16.24" y2="19.07"/><line x1="2" x2="6" y1="12" y2="12"/><line x1="18" x2="22" y1="12" y2="12"/><line x1="4.93" x2="7.76" y1="19.07" y2="16.24"/><line x1="16.24" x2="19.07" y1="7.76" y2="4.93"/>',
      'trending-up': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
      'edit': '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
      'trash': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
      'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      'columns': '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="9" x2="9" y1="3" y2="21"/><line x1="15" x2="15" y1="3" y2="21"/>',
      'list': '<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
      'chevron-left': '<polyline points="15 18 9 12 15 6"/>',
      'chevron-right': '<polyline points="9 18 15 12 9 6"/>',
      'chevron-down': '<polyline points="6 9 12 15 18 9"/>',
      'zap': '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
      'play': '<polygon points="6 3 20 12 6 21 6 3"/>',
      'pause': '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
      'square': '<rect width="14" height="14" x="5" y="5" rx="2"/>',
      'code': '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
      'smartphone': '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
      'briefcase': '<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
      'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
      'bookmark': '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
      'check-square': '<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
      'bug': '<path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/>',
      'star': '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
      'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
      'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
      'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
      'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      'user-plus': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>',
      'indian-rupee': '<path d="M6 3h12"/><path d="M6 8h12"/><path d="m6 13 8.5 8"/><path d="M6 13h3"/><path d="M9 13c6.667 0 6.667-10 0-10"/>',
      'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
      'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
      'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
      'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
      'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
      'camera': '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
      'grip': '<circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/>',
      'settings': '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
      'panel-left-close': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>',
      'panel-left-open': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>',
      'megaphone': '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
      'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>'
    };

    function getIcon(name, className = 'w-4 h-4') {
      const inner = SVG_ICONS[name] || SVG_ICONS['folder'];
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className} inline-block shrink-0" aria-hidden="true">${inner}</svg>`;
    }

    // -------------------- REAL MULTI-STEP CRM WORKFLOW EXECUTION ENGINE --------------------
    function evaluateWorkflowCondition(expr, record) {
      if (!expr || !expr.trim()) return true;
      try {
        const ctx = {
          ...(record.customProperties || {}),
          ...(record.customFields || {}),
          ...record
        };
        // Support simple expressions like: value >= 50000, score >= 80, stage == 'Proposal Sent'
        const cleanExpr = expr.replace(/\bAND\b/gi, '&&').replace(/\bOR\b/gi, '||');
        const keys = Object.keys(ctx).filter(k => /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k));
        const vals = keys.map(k => ctx[k]);
        const fn = new Function(...keys, `try { return Boolean(${cleanExpr}); } catch (e) { return true; }`);
        return fn(...vals);
      } catch (err) {
        return true;
      }
    }

    function interpolateRecordTokens(template, record) {
      if (!template) return '';
      return String(template).replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, key) => {
        if (record[key] !== undefined) return record[key];
        if (record.customProperties && record.customProperties[key] !== undefined) return record.customProperties[key];
        if (record.customFields && record.customFields[key] !== undefined) return record.customFields[key];
        return record.title || record.name || '';
      });
    }

    function parseDelayMs(configStr) {
      const s = String(configStr || '').toLowerCase();
      const numMatch = s.match(/(\d+(\.\d+)?)/);
      const num = numMatch ? parseFloat(numMatch[1]) : 1;
      if (s.includes('sec')) return Math.min(10000, num * 1000);
      if (s.includes('min')) return Math.min(10000, num * 1500);
      // Cap simulated UI delay at 1.5s so live CRM users see step progression without waiting days
      return 1200;
    }

    async function executeWorkflowPipeline(rawRule, record, objectType = 'Deal') {
      const wf = normalizeWorkflowObject(rawRule);

      // 1. Check enrollment trigger filter condition if configured
      if (wf.triggerCondition && !evaluateWorkflowCondition(wf.triggerCondition, record)) {
        appendAuditLog('WORKFLOW_SKIPPED', 'Workflow', `"${wf.name}" skipped "${record.title || record.name}" (condition not met)`);
        return;
      }

      wf.runs = (wf.runs || 0) + 1;
      const storedWf = (appState.workflows || []).find(w => w.id === wf.id);
      if (storedWf) storedWf.runs = wf.runs;

      const recLabel = record.title || record.name || 'Record';
      const timelineKey = `${objectType === 'Contact' ? 'lead' : objectType.toLowerCase()}_${record.id}`;
      appState.timelines[timelineKey] = appState.timelines[timelineKey] || [];

      showToast(`⚡ Enrolled "${recLabel}" into workflow "${wf.name}"`, 'info');
      appendAuditLog('WORKFLOW_ENROLLED', 'Workflow', `Enrolled "${recLabel}" in "${wf.name}" (${wf.steps.length} step(s))`);

      // 2. Execute each step sequentially
      for (let i = 0; i < wf.steps.length; i++) {
        const step = wf.steps[i];
        const cfg = interpolateRecordTokens(step.config || '', record);

        if (step.type === 'DELAY') {
          const waitMs = parseDelayMs(cfg);
          showToast(`⏳ [${wf.name}] Step ${i + 1}: Waiting (${cfg || 'Delay'})...`, 'info');
          await new Promise(resolve => setTimeout(resolve, waitMs));
          appState.timelines[timelineKey].unshift({
            id: 'tl_' + Date.now() + '_' + i,
            channel: 'Note',
            note: `[Workflow Delay Completed] ${wf.name} — ${cfg || 'Timer elapsed'}`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + TODAY_STR
          });
        } else if (step.type === 'IF_THEN_BRANCH') {
          const passed = evaluateWorkflowCondition(cfg, record);
          appState.timelines[timelineKey].unshift({
            id: 'tl_' + Date.now() + '_' + i,
            channel: 'Note',
            note: `[Workflow Branch: ${passed ? 'YES' : 'NO'}] Condition "${cfg}" evaluated to ${passed ? 'TRUE' : 'FALSE'}`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + TODAY_STR
          });
          if (!passed) {
            showToast(`🔀 Branch evaluated FALSE — stopping branch path.`, 'info');
            break;
          }
        } else if (step.type === 'SET_PROPERTY') {
          const [rawKey, ...rest] = cfg.split('=');
          const propKey = (rawKey || '').trim();
          const propVal = rest.join('=').trim();
          if (propKey) {
            if (propKey in record && propKey !== 'id') {
              record[propKey] = isNaN(Number(propVal)) || propVal === '' ? propVal : Number(propVal);
            } else {
              record.customProperties = record.customProperties || {};
              record.customProperties[propKey] = propVal;
              if (objectType === 'Contact') record.customFields = record.customProperties;
            }
            appendAuditLog('WORKFLOW_SET_PROP', objectType, `Workflow "${wf.name}" set ${propKey} = "${propVal}" on "${recLabel}"`);
          }
        } else if (step.type === 'CUSTOM_CODE') {
          try {
            const sandboxFn = new Function('record', 'properties', `
              let output = {};
              const exports = {};
              ${step.code || ''}
              if (typeof exports.main === 'function') {
                exports.main({ inputFields: { objectId: record.id, properties } }, (res) => {
                  if (res && res.outputFields) Object.assign(output, res.outputFields);
                });
              }
              return output;
            `);
            record.customProperties = record.customProperties || {};
            const out = sandboxFn(record, record.customProperties) || {};
            Object.assign(record.customProperties, out);
            if (objectType === 'Contact') record.customFields = record.customProperties;
            appState.timelines[timelineKey].unshift({
              id: 'tl_' + Date.now() + '_' + i,
              channel: 'Note',
              note: `[Custom Code Executed] Output: ${JSON.stringify(out)}`,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + TODAY_STR
            });
          } catch (codeErr) {
            showToast(`Custom code error: ${codeErr.message}`, 'error');
          }
        } else if (step.type === 'SEND_WHATSAPP_TEMPLATE') {
          const msg = cfg || `Automated WhatsApp follow-up sent to ${recLabel}`;
          appState.timelines[timelineKey].unshift({
            id: 'tl_' + Date.now() + '_' + i,
            channel: 'WhatsApp',
            note: `[Workflow WhatsApp] ${msg}`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + TODAY_STR
          });
        } else if (step.type === 'CREATE_FOLLOWUP_TASK' || step.type === 'CREATE_ONBOARDING_SPACE') {
          if (step.type === 'CREATE_ONBOARDING_SPACE') {
            const spName = record.company || recLabel;
            const code = spName.split(/\s+/).map(w => w[0]).join('').slice(0, 3).toUpperCase() || 'CLN';
            appState.spaces.push({ id: 'sp_' + Date.now(), code, name: spName, icon: 'rocket', color: '#059669', desc: `Auto-provisioned by workflow "${wf.name}"` });
          } else {
            let spId = appState.spaces[0]?.id;
            if (!spId) {
              spId = 'sp_' + Date.now();
              appState.spaces.push({ id: spId, code: 'CRM', name: 'CRM Follow-Ups', icon: 'target', color: '#0d9488', desc: 'Workflow Tasks' });
            }
            const sp = getSpaceById(spId);
            appState.tasks.unshift({
              id: 't_' + Date.now() + '_' + i,
              key: `${sp.code}-${101 + appState.tasks.length}`,
              spaceId: spId,
              type: 'Task',
              title: cfg || `[Workflow] Follow up on ${recLabel}`,
              status: 'To Do',
              priority: 'High',
              dueDate: offsetDate(1),
              reminder: `${offsetDate(1)}T11:00`,
              estHours: 1,
              notes: `Auto-created by workflow "${wf.name}"`
            });
          }
        } else if (step.type === 'SEND_WEBHOOK') {
          const url = cfg || 'https://httpbin.org/post';
          try {
            await fetch(url, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ workflow: wf.name, objectType, record })
            });
            appState.timelines[timelineKey].unshift({
              id: 'tl_' + Date.now() + '_' + i,
              channel: 'Note',
              note: `[Webhook POST 200 OK] Sent record JSON to ${url}`,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + TODAY_STR
            });
          } catch (whErr) {
            appState.timelines[timelineKey].unshift({
              id: 'tl_' + Date.now() + '_' + i,
              channel: 'Note',
              note: `[Webhook Queued] Target: ${url}`,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + TODAY_STR
            });
          }
        }
      }

      saveState();
      refreshAllUI();
      if (appState.auth?.token) {
        executeWorkspaceMongoPut(`Executed workflow "${wf.name}" on "${recLabel}"`);
      }
      showToast(`✅ Workflow "${wf.name}" completed all steps for "${recLabel}"!`, 'success');
    }

    function triggerAutomationEvent(eventCode, context) {
      const activeRules = (appState.workflows || []).filter(w => w.active && w.trigger === eventCode);
      const objType = String(eventCode).includes('LEAD') ? 'Contact' : 'Deal';
      activeRules.forEach(rule => {
        executeWorkflowPipeline(rule, context, objType);
      });
    }

    function manualRunWorkflowOnCRMRecord(workflowId) {
      const wf = (appState.workflows || []).find(w => w.id === workflowId);
      if (!wf) return;
      const norm = normalizeWorkflowObject(wf);
      const target = norm.objectType === 'Contact'
        ? appState.leads[0]
        : (norm.objectType === 'Space' ? appState.spaces[0] : appState.deals[0]);
      if (!target) {
        showToast(`Create at least one ${norm.objectType} record first to run this workflow.`, 'error');
        return;
      }
      executeWorkflowPipeline(norm, target, norm.objectType);
    }

    function hydrateStaticIcons() {
      document.querySelectorAll('[data-icon]').forEach(el => {
        const iconName = el.getAttribute('data-icon');
        const iconClass = el.getAttribute('data-icon-class') || 'w-4 h-4';
        el.innerHTML = getIcon(iconName, iconClass);
      });
    }

    function normalizeSpaceIconName(icon) {
      if (!icon) return 'folder';
      const map = {
        'fa-folder': 'folder',
        'fa-rocket': 'rocket',
        'fa-code': 'code',
        'fa-mobile-screen': 'smartphone',
        'fa-briefcase': 'briefcase',
        'fa-bullhorn': 'target'
      };
      return map[icon] || (SVG_ICONS[icon] ? icon : 'folder');
    }

    function formatINR(num) {
      return '₹' + Number(num || 0).toLocaleString('en-IN');
    }

    // -------------------- STATE & CONSTANTS --------------------
    const STORAGE_KEY = 'nexusflow_jira_spaces_v2';
    const TODAY_STR = new Date().toISOString().split('T')[0];

    function offsetDate(days) {
      const d = new Date();
      d.setDate(d.getDate() + days);
      return d.toISOString().split('T')[0];
    }

    const DEFAULT_PIPELINES = [
      { id: 'pipe_b2b', name: 'B2B Enterprise Sales', stages: ['New Lead', 'Qualified', 'Proposal Sent', 'Negotiation', 'Closed Won', 'Closed Lost'] },
      { id: 'pipe_retainer', name: 'Retainer & Expansion', stages: ['Discovery', 'Scope Review', 'Quote Shared', 'Legal / GST', 'Closed Won', 'Closed Lost'] }
    ];

    let appState = {
      spaces: [],
      tasks: [],
      timeLogs: [],
      pipelines: DEFAULT_PIPELINES,
      activePipelineId: 'pipe_b2b',
      deals: [],
      leads: [],
      timelines: {},
      workflows: [
        { id: 'wf_1', name: 'Proposal Sent → Auto Follow-Up Task', trigger: 'DEAL_STAGE_PROPOSAL', action: 'CREATE_FOLLOWUP_TASK', active: true, runs: 4 },
        { id: 'wf_2', name: 'Closed Won → Provision Client Space', trigger: 'DEAL_CLOSED_WON', action: 'CREATE_ONBOARDING_SPACE', active: true, runs: 2 }
      ],
      auditLogs: [],
      layoutOrders: {},
      propertySchemas: {
        contact: [],
        deal: [],
        space: [],
        task: []
      },
      forms: [],
      formLayouts: {
        deal: [
          { key: 'title', label: 'Deal Title', type: 'text', visible: true, required: true, system: true },
          { key: 'pipelineId', label: 'Pipeline', type: 'select', visible: true, required: true, system: true },
          { key: 'company', label: 'Company / Account', type: 'text', visible: true, required: true, system: true },
          { key: 'contact', label: 'Primary Contact & Phone', type: 'text', visible: true, required: false, system: true },
          { key: 'stage', label: 'Stage', type: 'select', visible: true, required: true, system: true },
          { key: 'probability', label: 'Win Prob. (%)', type: 'number', visible: true, required: false, system: true },
          { key: 'followUpDate', label: 'Follow-Up Date', type: 'date', visible: true, required: true, system: true }
        ],
        contact: [
          { key: 'name', label: 'Full Name', type: 'text', visible: true, required: true, system: true },
          { key: 'company', label: 'Company / Account', type: 'text', visible: true, required: true, system: true },
          { key: 'email', label: 'Email Address', type: 'email', visible: true, required: false, system: true },
          { key: 'phone', label: 'Phone / WhatsApp', type: 'tel', visible: true, required: true, system: true },
          { key: 'title', label: 'Job Title', type: 'text', visible: true, required: false, system: true },
          { key: 'source', label: 'Lead Source', type: 'select', visible: true, required: false, system: true },
          { key: 'score', label: 'AI Score (0-100)', type: 'number', visible: true, required: false, system: true }
        ]
      },
      taskViewMode: 'board',
      dealViewMode: 'board',
      sidebarCollapsed: false,
      theme: 'light',
      auth: {
        loggedIn: false,
        token: null,
        apiBase: 'http://localhost:5001/api',
        user: {
          id: '',
          name: 'Workspace Member',
          username: 'member',
          email: 'member@nexusflow.io',
          role: 'Member',
          dept: 'Operations',
          avatarColor: '#0d9488',
          avatarUrl: ''
        }
      }
    };

    let tempSettingsAvatarUrl = '';
    let tempSettingsAvatarColor = '#0d9488';
    let currentActiveSpaceId = null;
    let currentRecordContext = null; // { type: 'deal' | 'contact' | 'space' | 'task', id: string }
    let currentObjectRecordTab = 'overview';
    let isCreatingInlineSpace = false;
    let calendarViewDate = new Date();
    let projectHoursChartInstance = null;
    let taskStatusChartInstance = null;

    // Stopwatch State
    let timerInterval = null;
    let timerSeconds = 0;
    let isTimerRunning = false;

    // -------------------- AUDIT LOGGING ENGINE --------------------
    function appendAuditLog(action, entityType, details) {
      const actor = appState.auth?.user?.email || 'member@nexusflow.io';
      appState.auditLogs.unshift({
        id: 'aud_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + TODAY_STR,
        actor,
        entityType,
        action,
        details
      });
      if (appState.auditLogs.length > 200) appState.auditLogs.length = 200;
    }

    // -------------------- EVENT-DRIVEN WORKFLOW AUTOMATION ENGINE --------------------
    function triggerAutomationEvent(eventCode, context) {
      const activeRules = (appState.workflows || []).filter(w => w.active && w.trigger === eventCode);
      activeRules.forEach(rule => {
        rule.runs = (rule.runs || 0) + 1;
        if (rule.action === 'CREATE_FOLLOWUP_TASK') {
          let spId = appState.spaces[0]?.id;
          if (!spId) {
            spId = 'sp_' + Date.now();
            appState.spaces.push({ id: spId, code: 'CRM', name: 'CRM Follow-Ups', icon: 'target', color: '#0d9488', desc: 'Auto-created by Workflow Engine' });
          }
          const sp = getSpaceById(spId);
          appState.tasks.unshift({
            id: 't_' + Date.now(),
            key: `${sp.code}-${101 + appState.tasks.length}`,
            spaceId: spId,
            type: 'Task',
            title: `[Auto-Workflow] Follow up on ${context.title || context.name}`,
            status: 'To Do',
            priority: 'High',
            dueDate: offsetDate(1),
            reminder: `${offsetDate(1)}T11:00`,
            estHours: 1,
            notes: `Triggered by rule: ${rule.name}`
          });
          appendAuditLog('AUTOMATION_TRIGGERED', 'Workflow', `${rule.name} → Created follow-up task`);
          showToast(`⚡ Workflow "${rule.name}" created a follow-up task!`, 'info');
        } else if (rule.action === 'CREATE_ONBOARDING_SPACE') {
          const spName = context.company || context.title || 'New Won Client';
          const code = spName.split(/\s+/).map(w => w[0]).join('').slice(0, 3).toUpperCase() || 'CLN';
          const spId = 'sp_' + Date.now();
          appState.spaces.push({ id: spId, code, name: spName, icon: 'rocket', color: '#059669', desc: `Onboarding space auto-provisioned for deal ${context.title}` });
          appendAuditLog('AUTOMATION_TRIGGERED', 'Space', `${rule.name} → Provisioned Space "${spName}"`);
          showToast(`⚡ Workflow provisioned Client Space "${spName}"!`, 'success');
        } else if (rule.action === 'SEND_WHATSAPP_TEMPLATE') {
          const key = context.timelineKey || 'general';
          appState.timelines[key] = appState.timelines[key] || [];
          appState.timelines[key].unshift({
            id: 'tl_' + Date.now(),
            channel: 'WhatsApp',
            note: `[Auto-Template] Sent WhatsApp onboarding & brochure link to ${context.name || context.contact}`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + TODAY_STR
          });
          appendAuditLog('AUTOMATION_TRIGGERED', 'WhatsApp', `${rule.name} → Queued WhatsApp message`);
        }
      });
    }

    // -------------------- SAMPLE ENTERPRISE CRM GENERATOR --------------------
    function loadSampleCRMWorkspace() {
      const sampleId = 'sp_' + Date.now();
      appState.spaces.push({
        id: sampleId,
        code: 'SLP',
        name: 'Siloh Pro Enterprise',
        icon: 'rocket',
        color: '#0d9488',
        desc: 'Enterprise storefront implementation, quote delivery & sprint tracking.'
      });

      appState.leads.push(
        {
          id: 'ld_1',
          name: 'Aarav Sharma',
          company: 'Siloh Pro Retail Pvt Ltd',
          title: 'Chief Technology Officer',
          email: 'aarav@silohpro.in',
          phone: '+91 98112 34510',
          source: 'WhatsApp Inbound',
          score: 92,
          customFields: { GSTIN: '07AABCS1429B1Z5', City: 'New Delhi', 'Team Size': '120+' }
        },
        {
          id: 'ld_2',
          name: 'Dr. Neha Kapoor',
          company: 'Knowtion Health',
          title: 'Director of Digital',
          email: 'neha@knowtionhealth.com',
          phone: '+91 98710 66210',
          source: 'Web Form',
          score: 78,
          customFields: { GSTIN: '27AAACK8812M1Z2', City: 'Mumbai', 'Plan Interest': 'Enterprise' }
        },
        {
          id: 'ld_3',
          name: 'Rohan Malhotra',
          company: 'FinEdge Capital',
          title: 'VP Operations',
          email: 'rohan@finedge.in',
          phone: '+91 99100 77889',
          source: 'Referral',
          score: 45,
          customFields: { City: 'Bengaluru', Budget: '₹2.5L' }
        }
      );

      appState.deals.push(
        {
          id: 'dl_1',
          pipelineId: 'pipe_b2b',
          title: 'Siloh Pro Omnichannel Storefront',
          company: 'Siloh Pro Retail Pvt Ltd',
          contact: 'Aarav Sharma (+91 98112 34510)',
          stage: 'Proposal Sent',
          probability: 75,
          followUpDate: TODAY_STR,
          value: 245000,
          quoteItems: [
            { name: 'Enterprise CRM & Storefront Setup', qty: 1, price: 185000 },
            { name: 'WhatsApp Business API Integration', qty: 1, price: 60000 }
          ]
        },
        {
          id: 'dl_2',
          pipelineId: 'pipe_b2b',
          title: 'Knowtion Telehealth Portal v2',
          company: 'Knowtion Health',
          contact: 'Dr. Neha Kapoor (+91 98710 66210)',
          stage: 'Negotiation',
          probability: 85,
          followUpDate: offsetDate(2),
          value: 160000,
          quoteItems: [
            { name: 'Patient Portal & Custom Fields Engine', qty: 1, price: 160000 }
          ]
        }
      );

      appState.timelines['deal_dl_1'] = [
        { id: 'tl_1', channel: 'WhatsApp', note: 'Shared GST-compliant quote PDF on WhatsApp; client confirmed review today.', time: '10:30 AM • ' + TODAY_STR },
        { id: 'tl_2', channel: 'Call', note: '18-min discovery call with Aarav regarding Razorpay & ERP webhooks.', time: 'Yesterday' }
      ];

      appState.tasks.push(
        { id: 't_' + (Date.now() + 1), key: 'SLP-101', spaceId: sampleId, type: 'Story', title: 'Finalize GST quote & WhatsApp webhook setup', status: 'In Progress', priority: 'High', dueDate: TODAY_STR, reminder: `${TODAY_STR}T17:00`, estHours: 4, notes: 'Verify staging credentials.' },
        { id: 't_' + (Date.now() + 2), key: 'SLP-102', spaceId: sampleId, type: 'Task', title: 'Configure round-robin lead routing rules', status: 'To Do', priority: 'Medium', dueDate: offsetDate(2), reminder: '', estHours: 3, notes: 'Assign Delhi/NCR leads automatically.' }
      );

      appState.timeLogs.push({
        id: 'l_' + Date.now(),
        date: TODAY_STR,
        spaceId: sampleId,
        taskId: appState.tasks[0].id,
        hours: 2.5,
        notes: 'Built custom fields schema & proposal quote builder'
      });

      appendAuditLog('SEED_DEMO', 'Workspace', 'Loaded Enterprise CRM & Spaces sample dataset');
      saveState();
      refreshAllUI();
      showToast('Loaded Enterprise CRM, Leads, Deals & Project Spaces!', 'success');
    }

    function loadSampleSpace() {
      loadSampleCRMWorkspace();
    }

    // -------------------- PERSISTENCE & API SYNC --------------------
    function updateMongoSyncBadge(state, label) {
      const dot = document.getElementById('mongoSyncDot');
      const txt = document.getElementById('mongoSyncText');
      if (!dot || !txt) return;
      if (state === 'synced') {
        dot.className = 'w-2 h-2 rounded-full bg-emerald-500';
        txt.textContent = label || 'MongoDB Synced';
      } else if (state === 'syncing') {
        dot.className = 'w-2 h-2 rounded-full bg-teal-500 animate-ping';
        txt.textContent = label || 'Saving to MongoDB...';
      } else if (state === 'error') {
        dot.className = 'w-2 h-2 rounded-full bg-rose-500';
        txt.textContent = label || 'Sync Error';
      } else {
        dot.className = 'w-2 h-2 rounded-full bg-amber-500';
        txt.textContent = label || 'Local Mode';
      }
    }

    function getWsApiBase() {
      if (appState.auth?.apiBase) return appState.auth.apiBase;
      return 'http://localhost:5001/api';
    }

    async function wsApiFetch(endpoint, options = {}) {
      const base = getWsApiBase();
      const token = appState.auth?.token;
      const headers = {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {})
      };
      const res = await fetch(`${base}${endpoint}`, { ...options, headers });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const err = new Error(data.error || `HTTP ${res.status}`);
        err.status = res.status;
        throw err;
      }
      return data;
    }

    async function pullWorkspaceFromMongoDB() {
      if (!appState.auth?.token) {
        updateMongoSyncBadge('local', 'Local Mode');
        return;
      }
      updateMongoSyncBadge('syncing', 'Loading MongoDB...');
      try {
        const ws = await wsApiFetch('/workspace');
        if (Array.isArray(ws.spaces)) appState.spaces = ws.spaces.map(sp => ({ ...sp, icon: normalizeSpaceIconName(sp.icon) }));
        if (Array.isArray(ws.tasks)) appState.tasks = ws.tasks;
        if (Array.isArray(ws.timeLogs)) appState.timeLogs = ws.timeLogs;
        if (Array.isArray(ws.deals)) appState.deals = ws.deals;
        if (Array.isArray(ws.contacts)) appState.leads = ws.contacts;
        if (Array.isArray(ws.pipelines) && ws.pipelines.length > 0) appState.pipelines = ws.pipelines;
        if (ws.activePipelineId) appState.activePipelineId = ws.activePipelineId;
        if (ws.timelines && typeof ws.timelines === 'object') appState.timelines = ws.timelines;
        if (Array.isArray(ws.workflows) && ws.workflows.length > 0) appState.workflows = ws.workflows;
        if (Array.isArray(ws.auditLogs)) appState.auditLogs = ws.auditLogs;
        if (ws.layoutOrders && typeof ws.layoutOrders === 'object') appState.layoutOrders = ws.layoutOrders;
        if (ws.propertySchemas && typeof ws.propertySchemas === 'object') {
          appState.propertySchemas = { contact: [], deal: [], space: [], task: [], ...ws.propertySchemas };
        }
        if (ws.formLayouts && typeof ws.formLayouts === 'object') {
          appState.formLayouts = { ...appState.formLayouts, ...ws.formLayouts };
        }
        if (Array.isArray(ws.forms)) {
          appState.forms = ws.forms;
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
        updateMongoSyncBadge('synced', 'MongoDB Synced');
        refreshAllUI();
      } catch (err) {
        if (err.status === 401 || err.status === 403) {
          handleWorkspaceLogout();
        } else {
          updateMongoSyncBadge('error', 'Server Offline');
        }
      }
    }

    let syncDebounceTimer = null;
    async function executeWorkspaceMongoPut(activityNote = '') {
      if (!appState.auth?.token) {
        updateMongoSyncBadge('local', 'Local Mode');
        return;
      }
      updateMongoSyncBadge('syncing', 'Saving to MongoDB...');
      try {
        await wsApiFetch('/workspace', {
          method: 'PUT',
          body: JSON.stringify({
            spaces: appState.spaces,
            deals: appState.deals,
            contacts: appState.leads,
            tasks: appState.tasks,
            timeLogs: appState.timeLogs,
            pipelines: appState.pipelines,
            activePipelineId: appState.activePipelineId,
            timelines: appState.timelines,
            workflows: appState.workflows,
            auditLogs: appState.auditLogs,
            layoutOrders: appState.layoutOrders,
            propertySchemas: appState.propertySchemas,
            formLayouts: appState.formLayouts,
            forms: appState.forms,
            ...(activityNote ? { activityNote } : {})
          })
        });
        updateMongoSyncBadge('synced', 'MongoDB Synced');
      } catch (err) {
        updateMongoSyncBadge('error', 'Sync Failed');
        console.warn('Workspace sync warning:', err.message);
      }
    }

    function pushWorkspaceToMongoDB() {
      if (!appState.auth?.token) {
        updateMongoSyncBadge('local', 'Local Mode');
        return;
      }
      clearTimeout(syncDebounceTimer);
      syncDebounceTimer = setTimeout(() => {
        executeWorkspaceMongoPut();
      }, 300);
    }

    async function forceSyncWorkspaceNow() {
      if (!appState.auth?.token) {
        showToast('Sign in via login.html to sync with MongoDB.', 'info');
        return;
      }
      clearTimeout(syncDebounceTimer);
      await executeWorkspaceMongoPut('Manual CRM sync (Deals & Contacts)');
      showToast('All Deals & Contacts synced to MongoDB Compass!', 'success');
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          appState = {
            ...appState,
            ...parsed,
            pipelines: Array.isArray(parsed.pipelines) && parsed.pipelines.length ? parsed.pipelines : DEFAULT_PIPELINES,
            deals: Array.isArray(parsed.deals) ? parsed.deals : [],
            leads: Array.isArray(parsed.leads) ? parsed.leads : [],
            timelines: parsed.timelines || {},
            workflows: Array.isArray(parsed.workflows) ? parsed.workflows : appState.workflows,
            auditLogs: Array.isArray(parsed.auditLogs) ? parsed.auditLogs : [],
            auth: {
              loggedIn: false,
              token: null,
              apiBase: 'http://localhost:5001/api',
              user: {
                id: '',
                name: 'Workspace Member',
                username: 'member',
                email: 'member@nexusflow.io',
                role: 'Member',
                dept: 'Operations',
                avatarColor: '#0d9488',
                avatarUrl: ''
              },
              ...(parsed.auth || {})
            }
          };
          appState.spaces = (appState.spaces || []).map(sp => ({
            ...sp,
            icon: normalizeSpaceIconName(sp.icon)
          }));
        }
      } catch (e) {
        console.error('Failed to load state:', e);
      }
      applyTheme(appState.theme);
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      } catch (e) {
        console.error('Failed to save state:', e);
      }
      pushWorkspaceToMongoDB();
    }

    function clearWorkspaceEmpty() {
      appState.spaces = [];
      appState.tasks = [];
      appState.timeLogs = [];
      appState.deals = [];
      appState.leads = [];
      appState.timelines = {};
      currentActiveSpaceId = null;
      appendAuditLog('CLEAR_ALL', 'Workspace', 'Cleared all local CRM & Space records');
      saveState();
      refreshAllUI();
      switchTab('dashboard');
      showToast('Workspace cleared. Ready for new records!', 'info');
    }

    function exportDataJSON() {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState, null, 2));
      const dlAnchor = document.createElement('a');
      dlAnchor.setAttribute("href", dataStr);
      dlAnchor.setAttribute("download", `nexusflow-crm-${TODAY_STR}.json`);
      document.body.appendChild(dlAnchor);
      dlAnchor.click();
      dlAnchor.remove();
      showToast('CRM & Workspace backup exported!', 'success');
    }

    function importDataJSON(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        try {
          const imported = JSON.parse(e.target.result);
          if (Array.isArray(imported.spaces) || Array.isArray(imported.deals) || Array.isArray(imported.leads)) {
            appState = { ...appState, ...imported };
            appState.spaces = (appState.spaces || []).map(sp => ({
              ...sp,
              icon: normalizeSpaceIconName(sp.icon)
            }));
            appendAuditLog('IMPORT_JSON', 'Workspace', 'Imported full JSON snapshot');
            saveState();
            refreshAllUI();
            switchTab('dashboard');
            showToast('Backup imported successfully!', 'success');
          } else {
            showToast('Invalid backup file format.', 'error');
          }
        } catch (err) {
          showToast('Could not parse JSON file.', 'error');
        }
      };
      reader.readAsText(file);
      event.target.value = '';
    }

    // -------------------- THEME & NAVIGATION --------------------
    function toggleTheme() {
      appState.theme = appState.theme === 'dark' ? 'light' : 'dark';
      applyTheme(appState.theme);
      saveState();
      renderDashboardCharts();
    }

    function applyTheme(theme) {
      const html = document.documentElement;
      const dropIcon = document.getElementById('dropdownThemeIcon');
      const dropLabel = document.getElementById('dropdownThemeLabel');
      if (theme === 'dark') {
        html.classList.add('dark');
        if (dropIcon) dropIcon.innerHTML = getIcon('sun', 'w-4 h-4 text-amber-400');
        if (dropLabel) dropLabel.textContent = 'Dark';
      } else {
        html.classList.remove('dark');
        if (dropIcon) dropIcon.innerHTML = getIcon('moon', 'w-4 h-4 text-slate-600');
        if (dropLabel) dropLabel.textContent = 'Light';
      }
    }

    function toggleMobileSidebar() {
      const sidebar = document.getElementById('sidebar');
      const overlay = document.getElementById('mobileOverlay');
      sidebar.classList.toggle('-translate-x-full');
      overlay.classList.toggle('hidden');
    }

    function applySidebarCollapseState() {
      const sidebar = document.getElementById('sidebar');
      const iconWrap = document.getElementById('sidebarToggleIconWrap');
      if (!sidebar) return;
      if (appState.sidebarCollapsed) {
        sidebar.classList.add('sidebar-collapsed');
        if (iconWrap) iconWrap.innerHTML = getIcon('panel-left-open', 'w-4 h-4');
      } else {
        sidebar.classList.remove('sidebar-collapsed');
        if (iconWrap) iconWrap.innerHTML = getIcon('panel-left-close', 'w-4 h-4');
      }
    }

    function toggleSidebarCollapse() {
      appState.sidebarCollapsed = !appState.sidebarCollapsed;
      applySidebarCollapseState();
      saveState();
    }

    function switchTab(tabName) {
      if (tabName !== 'space-detail') {
        currentActiveSpaceId = null;
      }
      if (tabName !== 'object-record') {
        currentRecordContext = null;
      }

      const titles = {
        dashboard: 'CRM & Operations Dashboard',
        deals: 'Deal & Pipeline Engine (Multi-Pipeline)',
        leads: 'Lead & Contact Management',
        automations: 'Workflow Automation & AI Layer',
        forms: 'Marketing Forms & Embed Builder',
        governance: 'Audit Logs & Phased Architecture',
        'crm-settings': 'CRM Settings — Properties & Form Editor',
        tasks: 'All Tasks Across Spaces',
        calendar: 'Future Schedule & Follow-Up Calendar',
        timelogs: 'Daily Time Logs & Stopwatch'
      };
      if (titles[tabName]) {
        document.getElementById('pageTitle').textContent = titles[tabName];
      }

      document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
      const activeSection = document.getElementById(`view-${tabName}`);
      if (activeSection) activeSection.classList.remove('hidden');

      document.querySelectorAll('.nav-btn').forEach(btn => {
        if (!btn.dataset.nav) return;
        const isMatch = btn.dataset.nav === tabName;
        const isSubItem = Boolean(btn.closest('#crmSubNavList, #automationSubNavList, #marketingSubNavList'));
        const padClass = isSubItem ? 'px-3 py-1.5' : 'px-3.5 py-2';
        if (isMatch) {
          btn.className = `nav-btn w-full flex items-center gap-3 ${padClass} rounded-xl text-xs font-semibold bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 shadow-2xs transition-all cursor-pointer`;
        } else {
          btn.className = `nav-btn w-full flex items-center gap-3 ${padClass} rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-all cursor-pointer`;
        }
      });

      if (tabName === 'deals' || tabName === 'leads') {
        document.getElementById('crmSubNavList')?.classList.remove('hidden');
      } else if (tabName === 'automations') {
        document.getElementById('automationSubNavList')?.classList.remove('hidden');
      } else if (tabName === 'forms') {
        document.getElementById('marketingSubNavList')?.classList.remove('hidden');
      }

      renderSidebarSpaces();

      const sidebar = document.getElementById('sidebar');
      if (!sidebar.classList.contains('-translate-x-full') && window.innerWidth < 1024) {
        toggleMobileSidebar();
      }

      if (tabName === 'dashboard') renderDashboard();
      if (tabName === 'deals') renderDealsView();
      if (tabName === 'leads') renderLeadsView();
      if (tabName === 'automations') renderAutomationsAndAIView();
      if (tabName === 'forms') renderMarketingFormsView();
      if (tabName === 'governance') renderGovernanceView();
      if (tabName === 'crm-settings') renderCRMSettingsView();
      if (tabName === 'tasks') renderTasksView();
      if (tabName === 'calendar') renderCalendar();
      if (tabName === 'timelogs') renderTimeLogs();
    }

    // -------------------- MARKETING SIDEBAR & LEAD CAPTURE FORMS ENGINE --------------------
    function toggleSidebarSubMenu(listId, chevronId) {
      const listEl = document.getElementById(listId);
      const chevEl = document.getElementById(chevronId);
      if (!listEl) return;
      const isHidden = listEl.classList.toggle('hidden');
      if (chevEl) {
        chevEl.style.transform = isHidden ? 'rotate(-90deg)' : 'rotate(0deg)';
      }
    }

    function toggleMarketingNavMenu() {
      toggleSidebarSubMenu('marketingSubNavList', 'marketingChevronIcon');
    }

    let draftMarketingForm = null;
    let draggedPaletteProp = null;
    let draggedCanvasFieldIdx = null;
    let activeEmbedFormId = null;

    // -------------------- CRM SETTINGS (PROPERTIES & EDIT FORMS) --------------------
    let activeCRMSettingsObj = 'contact';
    let activeCRMSettingsSubTab = 'properties';

    function openCRMSettings(subTab = 'properties', objectType = null) {
      if (objectType) activeCRMSettingsObj = objectType;
      activeCRMSettingsSubTab = subTab;
      switchTab('crm-settings');
    }

    function switchCRMSettingsSubTab(subTab) {
      activeCRMSettingsSubTab = subTab;
      renderCRMSettingsView();
    }

    function onCRMSettingsObjectChange(objType) {
      activeCRMSettingsObj = objType;
      renderCRMSettingsView();
    }

    function ensureObjectCustomPropertiesFromSchema(type, rec) {
      const schemaList = appState.propertySchemas?.[type] || [];
      if (!schemaList.length) return;
      rec.customProperties = rec.customProperties || rec.customFields || {};
      schemaList.forEach(p => {
        if (rec.customProperties[p.key] === undefined && p.defaultValue !== undefined && p.defaultValue !== '') {
          rec.customProperties[p.key] = p.defaultValue;
        }
      });
      if (type === 'contact') rec.customFields = rec.customProperties;
    }

    function renderSchemaCustomInputsForModal(objType, existingValues = {}) {
      const schemaList = (appState.propertySchemas?.[objType] || []).filter(p => p.showInForm !== false);
      if (schemaList.length === 0) return '';
      return `
        <div class="p-3.5 rounded-xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-200/80 dark:border-teal-800/60 space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-teal-700 dark:text-teal-300">Custom Schema Properties</span>
            <button type="button" onclick="closeDealModal(); closeLeadModal(); openCRMSettings('properties', '${objType}')" class="text-[10px] font-semibold text-teal-600 hover:underline cursor-pointer">Manage Properties</button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${schemaList.map(p => {
              const val = existingValues[p.key] ?? p.defaultValue ?? '';
              const req = p.required ? 'required' : '';
              if (p.fieldType === 'select') {
                return `
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">${p.label}${p.required ? ' *' : ''}</label>
                    <select data-schema-key="${p.key}" ${req} class="schema-prop-input w-full px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs">
                      ${(p.options || []).map(o => `<option value="${o}" ${String(val) === String(o) ? 'selected' : ''}>${o}</option>`).join('')}
                    </select>
                  </div>
                `;
              }
              if (p.fieldType === 'checkbox') {
                return `
                  <label class="flex items-center gap-2 pt-4 text-xs font-semibold cursor-pointer">
                    <input type="checkbox" data-schema-key="${p.key}" ${val ? 'checked' : ''} class="schema-prop-input w-4 h-4 accent-teal-600" />
                    <span>${p.label}</span>
                  </label>
                `;
              }
              const inpType = p.fieldType === 'number' ? 'number' : (p.fieldType === 'date' ? 'date' : 'text');
              return `
                <div>
                  <label class="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">${p.label}${p.required ? ' *' : ''}</label>
                  <input type="${inpType}" data-schema-key="${p.key}" value="${val}" ${req} class="schema-prop-input w-full px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs" />
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    function renderCRMSettingsView() {
      const objSel = document.getElementById('crmObjectTypeSelect');
      if (objSel) objSel.value = activeCRMSettingsObj;

      const btnProp = document.getElementById('btnCrmTabProperties');
      const btnForm = document.getElementById('btnCrmTabForms');
      const subProp = document.getElementById('crmSubViewProperties');
      const subForm = document.getElementById('crmSubViewForms');

      if (activeCRMSettingsSubTab === 'properties') {
        btnProp.className = 'px-3.5 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-2xs cursor-pointer';
        btnForm.className = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 cursor-pointer';
        subProp.classList.remove('hidden');
        subForm.classList.add('hidden');
        renderCRMPropertiesTable();
      } else {
        btnForm.className = 'px-3.5 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-2xs cursor-pointer';
        btnProp.className = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 cursor-pointer';
        subForm.classList.remove('hidden');
        subProp.classList.add('hidden');
        renderCRMFormEditor();
      }
    }

    function renderCRMPropertiesTable() {
      const tbody = document.getElementById('crmPropertiesTableBody');
      if (!tbody) return;
      const list = appState.propertySchemas?.[activeCRMSettingsObj] || [];
      const q = (document.getElementById('propSearchInput')?.value || '').toLowerCase();
      const grp = document.getElementById('propGroupFilter')?.value || 'ALL';
      const fType = document.getElementById('propTypeFilter')?.value || 'ALL';

      const filtered = list.filter(p => {
        const mQ = !q || p.label.toLowerCase().includes(q) || p.key.toLowerCase().includes(q);
        const mG = grp === 'ALL' || p.group === grp;
        const mT = fType === 'ALL' || p.fieldType === fType;
        return mQ && mG && mT;
      });

      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="py-10 text-center text-xs text-slate-400">No custom properties for ${activeCRMSettingsObj} yet. Click <strong>"Create property"</strong> to add one and link it to MongoDB!</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map(p => `
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
          <td class="py-3.5 px-4">
            <p class="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">${p.label}</p>
            <p class="text-[11px] font-mono text-teal-600 dark:text-teal-400">${p.key}</p>
          </td>
          <td class="py-3.5 px-4 text-xs font-medium">${p.fieldType}</td>
          <td class="py-3.5 px-4 text-xs text-slate-500">${p.group}</td>
          <td class="py-3.5 px-4">
            <input type="checkbox" ${p.showInForm !== false ? 'checked' : ''} onchange="toggleSchemaPropInForm('${p.id}', this.checked)" class="w-4 h-4 accent-teal-600 cursor-pointer" />
          </td>
          <td class="py-3.5 px-4 text-xs text-slate-500">${p.createdBy || 'Member'}</td>
          <td class="py-3.5 px-4 text-right">
            <button type="button" onclick="deleteSchemaProperty('${p.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 cursor-pointer">${getIcon('trash', 'w-3.5 h-3.5')}</button>
          </td>
        </tr>
      `).join('');
    }

    function openCreatePropertyModal() {
      document.getElementById('editPropertyId').value = '';
      document.getElementById('propObjectInput').value = activeCRMSettingsObj;
      document.getElementById('propLabelInput').value = '';
      document.getElementById('propKeyInput').value = '';
      document.getElementById('propDefaultValInput').value = '';
      document.getElementById('propOptionsInput').value = '';
      document.getElementById('propDropdownOptionsWrap').classList.add('hidden');
      const m = document.getElementById('createPropertyModal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeCreatePropertyModal() {
      const m = document.getElementById('createPropertyModal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function autoGeneratePropertyInternalKey() {
      const lbl = document.getElementById('propLabelInput').value.trim();
      document.getElementById('propKeyInput').value = lbl.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    }

    function togglePropertyOptionsField() {
      const ft = document.getElementById('propFieldTypeInput').value;
      document.getElementById('propDropdownOptionsWrap').classList.toggle('hidden', ft !== 'select');
    }

    async function handleCreatePropertySubmit(e) {
      e.preventDefault();
      const objType = document.getElementById('propObjectInput').value;
      const group = document.getElementById('propGroupInput').value;
      const label = document.getElementById('propLabelInput').value.trim();
      const key = document.getElementById('propKeyInput').value.trim();
      const fieldType = document.getElementById('propFieldTypeInput').value;
      const defaultValue = document.getElementById('propDefaultValInput').value.trim();
      const options = document.getElementById('propOptionsInput').value.split(',').map(s => s.trim()).filter(Boolean);
      const showInForm = document.getElementById('propShowInFormInput').checked;
      const required = document.getElementById('propRequiredInput').checked;

      appState.propertySchemas = appState.propertySchemas || { contact: [], deal: [], space: [], task: [] };
      appState.propertySchemas[objType] = appState.propertySchemas[objType] || [];
      appState.propertySchemas[objType].unshift({
        id: 'prop_' + Date.now(),
        group,
        label,
        key,
        fieldType,
        defaultValue,
        options,
        showInForm,
        required,
        createdBy: appState.auth?.user?.name || 'Workspace Member'
      });

      activeCRMSettingsObj = objType;
      saveState();
      closeCreatePropertyModal();
      renderCRMSettingsView();
      if (appState.auth?.token) {
        await executeWorkspaceMongoPut(`Created ${objType} property "${label}" (${key})`);
      }
      showToast(`Property "${label}" created & synced to MongoDB!`, 'success');
    }

    function toggleSchemaPropInForm(propId, checked) {
      const list = appState.propertySchemas?.[activeCRMSettingsObj] || [];
      const item = list.find(p => p.id === propId);
      if (item) {
        item.showInForm = checked;
        saveState();
        renderCRMFormEditor();
      }
    }

    function deleteSchemaProperty(propId) {
      if (!appState.propertySchemas?.[activeCRMSettingsObj]) return;
      appState.propertySchemas[activeCRMSettingsObj] = appState.propertySchemas[activeCRMSettingsObj].filter(p => p.id !== propId);
      saveState();
      renderCRMSettingsView();
      showToast('Property removed.', 'info');
    }

    function renderCRMFormEditor() {
      const titleEl = document.getElementById('formEditorTitle');
      const listEl = document.getElementById('crmFormFieldsManagerList');
      const previewEl = document.getElementById('crmLivePayloadPreview');
      if (!listEl || !previewEl) return;

      const labelMap = { contact: 'Add Lead / Contact', deal: 'Create Sales Deal', space: 'Create Project Space', task: 'Create Task' };
      if (titleEl) titleEl.textContent = `Edit "${labelMap[activeCRMSettingsObj] || 'Record'}" Form`;

      const customProps = appState.propertySchemas?.[activeCRMSettingsObj] || [];
      listEl.innerHTML = customProps.length === 0
        ? `<div class="p-6 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-center text-xs text-slate-400">Click <strong>"+ Add Custom Property"</strong> to add custom fields to this form.</div>`
        : customProps.map(p => `
          <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 text-xs">
            <div>
              <p class="font-bold text-slate-800 dark:text-slate-100">${p.label} <span class="font-mono text-[10px] text-teal-600">(${p.key})</span></p>
              <p class="text-[10px] text-slate-400">${p.fieldType} • ${p.group}</p>
            </div>
            <label class="inline-flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" ${p.showInForm !== false ? 'checked' : ''} onchange="toggleSchemaPropInForm('${p.id}', this.checked)" class="w-4 h-4 accent-teal-600" />
              <span>Visible</span>
            </label>
          </div>
        `).join('');

      const sampleCustom = {};
      customProps.forEach(p => { sampleCustom[p.key] = p.defaultValue || `<${p.fieldType}>`; });
      previewEl.textContent = JSON.stringify({
        objectType: activeCRMSettingsObj,
        ownerId: appState.auth?.user?.id || 'mongodb_object_id',
        customProperties: sampleCustom
      }, null, 2);
    }

    function testActiveObjectCreateModal() {
      if (activeCRMSettingsObj === 'deal') openDealModal();
      else if (activeCRMSettingsObj === 'contact') openLeadModal();
      else if (activeCRMSettingsObj === 'space') openSpaceModal();
      else openTaskModal();
    }

    function exportObjectPropertiesJSON() {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(appState.propertySchemas, null, 2));
      const a = document.createElement('a');
      a.href = dataStr;
      a.download = `nexusflow-properties-${TODAY_STR}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }

    function getAllAvailableContactFormProperties() {
      const builtIn = [
        { key: 'name', label: 'Full Name', fieldType: 'text', placeholder: 'Enter full name', required: true },
        { key: 'email', label: 'Email Address', fieldType: 'email', placeholder: 'you@company.com', required: true },
        { key: 'phone', label: 'Phone / WhatsApp', fieldType: 'tel', placeholder: '+91 98110 00000', required: false },
        { key: 'company', label: 'Company Name', fieldType: 'text', placeholder: 'Company / Organization', required: false },
        { key: 'title', label: 'Job Title', fieldType: 'text', placeholder: 'e.g. Founder, CTO', required: false },
        { key: 'lifecycleStage', label: 'Lifecycle Stage', fieldType: 'select', options: ['Lead', 'Marketing Qualified', 'Sales Qualified', 'Opportunity'], required: false }
      ];
      const custom = (appState.propertySchemas?.contact || []).map(p => ({
        key: p.key,
        label: p.label,
        fieldType: p.fieldType || 'text',
        options: p.options || [],
        placeholder: `Enter ${p.label}`,
        required: Boolean(p.required),
        isCustom: true
      }));
      return [...builtIn, ...custom];
    }

    function renderMarketingFormsView() {
      const navBadge = document.getElementById('navFormCount');
      if (navBadge) navBadge.textContent = (appState.forms || []).length;

      const tbody = document.getElementById('marketingFormsTableBody');
      if (!tbody) return;

      const list = appState.forms || [];
      if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="py-12 text-center text-xs text-slate-400">No marketing forms created yet. Click <strong>"Create form"</strong> to drag &amp; drop Contact properties and generate your website embed code!</td></tr>`;
        return;
      }

      tbody.innerHTML = list.map(f => `
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
          <td class="py-3.5 px-4">
            <button type="button" onclick="openFormBuilder('${f.id}')" class="text-left group cursor-pointer">
              <p class="font-bold text-slate-900 dark:text-white group-hover:text-teal-600 transition text-xs sm:text-sm">${f.name}</p>
              <p class="text-[11px] font-mono text-slate-400">ID: ${f.id}</p>
            </button>
          </td>
          <td class="py-3.5 px-4">
            <div class="flex flex-wrap gap-1">
              ${(f.fields || []).map(fld => `<span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-700 dark:text-slate-300">${fld.label}${fld.required ? '*' : ''}</span>`).join('')}
            </div>
          </td>
          <td class="py-3.5 px-4 text-xs font-bold text-emerald-600 dark:text-emerald-400">${Number(f.submissions || 0)} contacts</td>
          <td class="py-3.5 px-4"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">${f.status || 'Published'}</span></td>
          <td class="py-3.5 px-4 text-right whitespace-nowrap">
            <div class="inline-flex items-center gap-1.5">
              <button type="button" onclick="openFormLiveTestModal('${f.id}')" class="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold cursor-pointer">Test Form</button>
              <button type="button" onclick="openFormEmbedModal('${f.id}')" class="px-2.5 py-1 rounded-lg bg-orange-50 dark:bg-orange-950 text-orange-700 dark:text-orange-300 text-[11px] font-bold cursor-pointer">Embed Code</button>
              <button type="button" onclick="openFormBuilder('${f.id}')" class="px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-[11px] font-semibold cursor-pointer">Edit</button>
              <button type="button" onclick="deleteMarketingForm('${f.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 cursor-pointer" title="Delete Form">${getIcon('trash', 'w-3.5 h-3.5')}</button>
            </div>
          </td>
        </tr>
      `).join('');
    }

    function openFormBuilder(formId = null) {
      if (formId) {
        const found = (appState.forms || []).find(x => x.id === formId);
        draftMarketingForm = found ? JSON.parse(JSON.stringify(found)) : null;
      }
      if (!draftMarketingForm || !formId) {
        draftMarketingForm = {
          id: 'frm_' + Date.now(),
          name: 'Website Lead Capture Form',
          status: 'Published',
          submissions: 0,
          submitButtonText: 'Submit',
          successMessage: "Thank you! We've received your details and created your Contact record.",
          fields: [
            { key: 'name', label: 'Full Name', fieldType: 'text', placeholder: 'Enter your name', required: true },
            { key: 'email', label: 'Email Address', fieldType: 'email', placeholder: 'you@company.com', required: true },
            { key: 'phone', label: 'Phone / WhatsApp', fieldType: 'tel', placeholder: '+91 98110 00000', required: false }
          ]
        };
      }

      document.getElementById('fbFormNameInput').value = draftMarketingForm.name;
      document.getElementById('fbSubmitBtnTextInput').value = draftMarketingForm.submitButtonText || 'Submit';
      document.getElementById('fbSuccessMsgInput').value = draftMarketingForm.successMessage || '';

      document.getElementById('formsDirectoryPane').classList.add('hidden');
      document.getElementById('formBuilderEditorPane').classList.remove('hidden');
      renderFormBuilderPalette();
      renderFormBuilderCanvas();
    }

    function closeFormBuilder() {
      draftMarketingForm = null;
      document.getElementById('formBuilderEditorPane').classList.add('hidden');
      document.getElementById('formsDirectoryPane').classList.remove('hidden');
      renderMarketingFormsView();
    }

    function renderFormBuilderPalette() {
      const container = document.getElementById('fbContactPropsPaletteList');
      if (!container) return;
      const q = (document.getElementById('fbPropSearchInput')?.value || '').toLowerCase();
      const usedKeys = new Set((draftMarketingForm?.fields || []).map(f => f.key));
      const props = getAllAvailableContactFormProperties().filter(p => !q || p.label.toLowerCase().includes(q) || p.key.toLowerCase().includes(q));

      container.innerHTML = props.map(p => {
        const added = usedKeys.has(p.key);
        return `
          <div draggable="true"
               ondragstart="handlePalettePropDragStart(event, '${p.key}')"
               class="p-2.5 rounded-xl border ${added ? 'border-teal-200 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/20' : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:border-teal-500'} flex items-center justify-between gap-2 cursor-grab transition">
            <div class="flex items-center gap-2 min-w-0">
              <span class="text-slate-400" data-icon="grip" data-icon-class="w-3.5 h-3.5">${getIcon('grip', 'w-3.5 h-3.5')}</span>
              <div class="min-w-0">
                <p class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">${p.label}</p>
                <p class="text-[10px] font-mono text-slate-400 truncate">${p.key} • ${p.fieldType}${p.isCustom ? ' (Custom)' : ''}</p>
              </div>
            </div>
            <button type="button" onclick="addContactPropToDraftForm('${p.key}')" class="px-2 py-1 rounded-lg ${added ? 'bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500'} text-[11px] font-bold cursor-pointer shrink-0">
              ${added ? 'Added' : '+ Add'}
            </button>
          </div>
        `;
      }).join('');
    }

    function handlePalettePropDragStart(e, propKey) {
      draggedPaletteProp = propKey;
      draggedCanvasFieldIdx = null;
      e.dataTransfer.effectAllowed = 'copy';
    }

    function handleFbCanvasDragOver(e) {
      e.preventDefault();
      document.getElementById('fbDropCanvasBox')?.classList.add('drag-over');
    }

    function handleFbCanvasDragLeave() {
      document.getElementById('fbDropCanvasBox')?.classList.remove('drag-over');
    }

    function handleFbCanvasDrop(e) {
      e.preventDefault();
      document.getElementById('fbDropCanvasBox')?.classList.remove('drag-over');
      if (draggedPaletteProp) {
        addContactPropToDraftForm(draggedPaletteProp);
        draggedPaletteProp = null;
      }
    }

    function addContactPropToDraftForm(propKey) {
      if (!draftMarketingForm) return;
      const all = getAllAvailableContactFormProperties();
      const found = all.find(p => p.key === propKey);
      if (!found) return;
      if (draftMarketingForm.fields.some(f => f.key === propKey)) {
        showToast(`"${found.label}" is already in the form.`, 'info');
        return;
      }
      draftMarketingForm.fields.push({
        key: found.key,
        label: found.label,
        fieldType: found.fieldType,
        options: found.options || [],
        placeholder: found.placeholder || `Enter ${found.label}`,
        required: Boolean(found.required)
      });
      renderFormBuilderPalette();
      renderFormBuilderCanvas();
    }

    function removeDraftFormField(idx) {
      if (!draftMarketingForm) return;
      draftMarketingForm.fields.splice(idx, 1);
      renderFormBuilderPalette();
      renderFormBuilderCanvas();
    }

    function toggleDraftFormFieldRequired(idx, checked) {
      if (draftMarketingForm?.fields?.[idx]) {
        draftMarketingForm.fields[idx].required = checked;
      }
    }

    function handleCanvasFieldDragStart(e, idx) {
      draggedCanvasFieldIdx = idx;
      draggedPaletteProp = null;
      e.stopPropagation();
    }

    function handleCanvasFieldDrop(e, targetIdx) {
      e.preventDefault();
      e.stopPropagation();
      if (draggedPaletteProp) {
        addContactPropToDraftForm(draggedPaletteProp);
        draggedPaletteProp = null;
        return;
      }
      if (draggedCanvasFieldIdx === null || draggedCanvasFieldIdx === targetIdx || !draftMarketingForm) return;
      const moved = draftMarketingForm.fields.splice(draggedCanvasFieldIdx, 1)[0];
      draftMarketingForm.fields.splice(targetIdx, 0, moved);
      draggedCanvasFieldIdx = null;
      renderFormBuilderCanvas();
    }

    function updateDraftFormPreview() {
      const btnText = document.getElementById('fbSubmitBtnTextInput')?.value || 'Submit';
      const titleText = document.getElementById('fbFormNameInput')?.value || 'Website Contact Form';
      const headEl = document.getElementById('fbCanvasHeading');
      const btnEl = document.getElementById('fbCanvasSubmitPreviewBtn');
      if (headEl) headEl.textContent = titleText;
      if (btnEl) btnEl.textContent = btnText;
    }

    function renderFormBuilderCanvas() {
      if (!draftMarketingForm) return;
      updateDraftFormPreview();
      const listEl = document.getElementById('fbCanvasFieldsList');
      if (!listEl) return;

      if (draftMarketingForm.fields.length === 0) {
        listEl.innerHTML = `<div class="p-8 rounded-xl bg-slate-50 dark:bg-slate-800/40 text-center text-xs text-slate-400">Drag any Contact property from the left sidebar and drop it here.</div>`;
        return;
      }

      listEl.innerHTML = draftMarketingForm.fields.map((f, idx) => `
        <div draggable="true"
             ondragstart="handleCanvasFieldDragStart(event, ${idx})"
             ondragover="event.preventDefault()"
             ondrop="handleCanvasFieldDrop(event, ${idx})"
             class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-teal-500 space-y-2 cursor-grab transition">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="text-slate-400">${getIcon('grip', 'w-3.5 h-3.5')}</span>
              <span class="text-xs font-bold text-slate-800 dark:text-slate-100">${f.label}</span>
              <span class="text-[10px] font-mono text-slate-400">(${f.key})</span>
            </div>
            <div class="flex items-center gap-3 text-[11px]">
              <label class="inline-flex items-center gap-1 cursor-pointer">
                <input type="checkbox" ${f.required ? 'checked' : ''} onchange="toggleDraftFormFieldRequired(${idx}, this.checked)" class="w-3.5 h-3.5 accent-rose-600" />
                <span>Required</span>
              </label>
              <button type="button" onclick="removeDraftFormField(${idx})" class="text-slate-400 hover:text-rose-500 font-bold cursor-pointer">✕</button>
            </div>
          </div>
          <input type="text" disabled placeholder="${f.placeholder || f.label}" class="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs opacity-75" />
        </div>
      `).join('');
    }

    function openQuickContactPropFromFormBuilder() {
      const label = prompt('New Contact Property Label (e.g. Company Size, City, Budget):');
      if (!label || !label.trim()) return;
      const key = label.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
      appState.propertySchemas = appState.propertySchemas || { contact: [], deal: [], space: [], task: [] };
      appState.propertySchemas.contact.unshift({
        id: 'prop_' + Date.now(),
        group: 'Contact information',
        label: label.trim(),
        key,
        fieldType: 'text',
        defaultValue: '',
        options: [],
        showInForm: true,
        required: false,
        createdBy: appState.auth?.user?.name || 'Workspace Member'
      });
      saveState();
      renderFormBuilderPalette();
      addContactPropToDraftForm(key);
      showToast(`Created Contact property "${label.trim()}" & added to form!`, 'success');
    }

    async function saveFormAndShowEmbed() {
      if (!draftMarketingForm) return;
      draftMarketingForm.name = document.getElementById('fbFormNameInput').value.trim() || 'Website Contact Form';
      draftMarketingForm.submitButtonText = document.getElementById('fbSubmitBtnTextInput').value.trim() || 'Submit';
      draftMarketingForm.successMessage = document.getElementById('fbSuccessMsgInput').value.trim() || 'Thank you!';

      appState.forms = appState.forms || [];
      const idx = appState.forms.findIndex(f => f.id === draftMarketingForm.id);
      if (idx > -1) {
        appState.forms[idx] = { ...draftMarketingForm };
      } else {
        appState.forms.unshift({ ...draftMarketingForm });
      }

      const savedId = draftMarketingForm.id;
      appendAuditLog('MARKETING_FORM_SAVED', 'Form', `Saved embeddable form "${draftMarketingForm.name}"`);
      saveState();
      if (appState.auth?.token) {
        await executeWorkspaceMongoPut(`Saved marketing form "${draftMarketingForm.name}" to MongoDB`);
      }
      closeFormBuilder();
      openFormEmbedModal(savedId);
    }

    function generateEmbedSnippetForForm(form) {
      const apiBase = getWsApiBase();
      const submitUrl = `${apiBase}/workspace/forms/public/${form.id}/submit`;
      const inputsHtml = (form.fields || []).map(f => {
        const req = f.required ? ' required' : '';
        if (f.fieldType === 'select') {
          const opts = (f.options || []).map(o => `<option value="${o}">${o}</option>`).join('');
          return `    <label style="display:block;font-size:13px;font-weight:600;margin-bottom:4px;">${f.label}${f.required ? ' *' : ''}</label>\n    <select name="${f.key}"${req} style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:12px;">${opts}</select>`;
        }
        const type = f.fieldType === 'email' ? 'email' : (f.fieldType === 'number' ? 'number' : (f.fieldType === 'date' ? 'date' : 'text'));
        return `    <label style="display:block;font-size:13px;font-weight:600;margin-bottom:4px;">${f.label}${f.required ? ' *' : ''}</label>\n    <input type="${type}" name="${f.key}" placeholder="${f.placeholder || f.label}"${req} style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:12px;box-sizing:border-box;" />`;
      }).join('\n');

      return `<!-- NexusFlow CRM Embed Form: ${form.name} -->
<div id="nexusflow-form-wrap-${form.id}" style="max-width:440px;font-family:system-ui,sans-serif;padding:24px;border:1px solid #e2e8f0;border-radius:16px;background:#ffffff;">
  <h3 style="margin:0 0 14px;font-size:18px;color:#0f172a;">${form.name}</h3>
  <form id="nexusflow-form-${form.id}">
${inputsHtml}
    <button type="submit" style="width:100%;padding:11px 16px;background:#0d9488;color:#fff;border:none;border-radius:10px;font-weight:700;cursor:pointer;">${form.submitButtonText || 'Submit'}</button>
  </form>
  <p id="nexusflow-msg-${form.id}" style="display:none;margin-top:12px;font-size:13px;font-weight:600;color:#059669;"></p>
</div>
<script>
  document.getElementById('nexusflow-form-${form.id}').addEventListener('submit', async function(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const res = await fetch('${submitUrl}', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (res.ok) {
      e.target.style.display = 'none';
      const msg = document.getElementById('nexusflow-msg-${form.id}');
      msg.textContent = json.message || '${(form.successMessage || 'Submitted!').replace(/'/g, "\\'")}';
      msg.style.display = 'block';
    }
  });
<\/script>`;
    }

    function openFormEmbedModal(formId) {
      const form = (appState.forms || []).find(f => f.id === formId);
      if (!form) return;
      activeEmbedFormId = form.id;
      document.getElementById('formEmbedModalTitle').textContent = `Embed Code — ${form.name}`;
      document.getElementById('formEmbedCodeTextarea').value = generateEmbedSnippetForForm(form);
      const m = document.getElementById('formEmbedModal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeFormEmbedModal() {
      const m = document.getElementById('formEmbedModal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function copyFormEmbedCode() {
      const ta = document.getElementById('formEmbedCodeTextarea');
      if (!ta) return;
      ta.select();
      document.execCommand('copy');
      showToast('Embed code copied to clipboard!', 'success');
    }

    function openFormLiveTestModal(formId = null) {
      const form = formId
        ? (appState.forms || []).find(f => f.id === formId)
        : draftMarketingForm;
      if (!form) return;
      activeEmbedFormId = form.id;
      document.getElementById('liveTestFormTitle').textContent = form.name;

      const formEl = document.getElementById('liveTestFormElement');
      formEl.innerHTML = (form.fields || []).map(f => {
        const req = f.required ? 'required' : '';
        if (f.fieldType === 'select') {
          return `
            <div>
              <label class="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">${f.label}${f.required ? ' *' : ''}</label>
              <select name="${f.key}" ${req} class="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                ${(f.options || []).map(o => `<option value="${o}">${o}</option>`).join('')}
              </select>
            </div>
          `;
        }
        const t = f.fieldType === 'email' ? 'email' : (f.fieldType === 'number' ? 'number' : (f.fieldType === 'date' ? 'date' : 'text'));
        return `
          <div>
            <label class="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">${f.label}${f.required ? ' *' : ''}</label>
            <input type="${t}" name="${f.key}" placeholder="${f.placeholder || f.label}" ${req} class="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs" />
          </div>
        `;
      }).join('') + `
        <div class="pt-2 flex justify-end gap-2">
          <button type="button" onclick="closeFormLiveTestModal()" class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 cursor-pointer">Cancel</button>
          <button type="submit" class="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer">${form.submitButtonText || 'Submit'}</button>
        </div>
      `;

      const m = document.getElementById('formLiveTestModal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeFormLiveTestModal() {
      const m = document.getElementById('formLiveTestModal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    async function handleLiveTestFormSubmit(e) {
      e.preventDefault();
      const payload = Object.fromEntries(new FormData(e.target).entries());
      const form = (appState.forms || []).find(f => f.id === activeEmbedFormId) || draftMarketingForm;

      // Try hitting the real public backend endpoint first
      if (appState.auth?.token && form && (appState.forms || []).some(f => f.id === form.id)) {
        try {
          const res = await fetch(`${getWsApiBase()}/workspace/forms/public/${form.id}/submit`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (res.ok) {
            closeFormLiveTestModal();
            await pullWorkspaceFromMongoDB();
            const createdContact = appState.leads[0];
            if (createdContact) triggerAutomationEvent('LEAD_CREATED', createdContact);
            showToast(`Form submitted! Contact created in MongoDB.`, 'success');
            return;
          }
        } catch (err) {}
      }

      // Local fallback if form wasn't saved to DB yet
      const standardKeys = new Set(['name', 'email', 'phone', 'company', 'title', 'lifecycleStage', 'score']);
      const customFields = {};
      Object.entries(payload).forEach(([k, v]) => {
        if (!standardKeys.has(k) && v !== '') customFields[k] = v;
      });
      const newLead = {
        id: 'ld_form_' + Date.now(),
        name: payload.name || (payload.email || 'Web Lead').split('@')[0],
        company: payload.company || 'Inbound Web Lead',
        title: payload.title || 'Contact',
        email: (payload.email || '').toLowerCase(),
        phone: payload.phone || '',
        source: `Form: ${form?.name || 'Website Form'}`,
        score: 80,
        lifecycleStage: payload.lifecycleStage || 'Lead',
        customFields,
        customProperties: customFields,
        createdAt: TODAY_STR
      };
      appState.leads.unshift(newLead);
      if (form) form.submissions = Number(form.submissions || 0) + 1;
      triggerAutomationEvent('LEAD_CREATED', newLead);
      saveState();
      refreshAllUI();
      closeFormLiveTestModal();
      showToast(`Contact "${newLead.name}" created from form submission!`, 'success');
    }

    function deleteMarketingForm(formId) {
      appState.forms = (appState.forms || []).filter(f => f.id !== formId);
      saveState();
      renderMarketingFormsView();
      showToast('Marketing form deleted.', 'info');
    }

    function openSpaceView(spaceId) {
      const space = getSpaceById(spaceId);
      if (!space) return;
      currentActiveSpaceId = spaceId;

      document.getElementById('pageTitle').textContent = `${space.name} (${space.code})`;
      document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
      document.getElementById('view-space-detail').classList.remove('hidden');

      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.className = 'nav-btn w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-all cursor-pointer';
      });

      renderSidebarSpaces();
      renderSpaceDetailView();

      const sidebar = document.getElementById('sidebar');
      if (!sidebar.classList.contains('-translate-x-full') && window.innerWidth < 1024) {
        toggleMobileSidebar();
      }
    }

    // -------------------- HELPER CALCULATIONS --------------------
    function getSpaceById(id) {
      return appState.spaces.find(s => s.id === id) || null;
    }

    function getTaskLoggedHours(taskId) {
      return appState.timeLogs
        .filter(log => log.taskId === taskId)
        .reduce((sum, log) => sum + Number(log.hours || 0), 0);
    }

    function getSpaceLoggedHours(spaceId) {
      return appState.timeLogs
        .filter(log => log.spaceId === spaceId)
        .reduce((sum, log) => sum + Number(log.hours || 0), 0);
    }

    function getReminderStatus(task) {
      if (task.status === 'Done') return null;
      if (task.dueDate < TODAY_STR) {
        return { label: 'OVERDUE', color: 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 border-rose-200 dark:border-rose-800', urgent: true };
      }
      if (task.dueDate === TODAY_STR) {
        return { label: 'DUE TODAY', color: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-200 dark:border-amber-800', urgent: true };
      }
      if (task.reminder) {
        return { label: 'REMINDER SET', color: 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300 border-sky-200 dark:border-sky-800', urgent: false };
      }
      return null;
    }

    function getPriorityBadge(priority) {
      const map = {
        Critical: 'bg-rose-50 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300 border-rose-200 dark:border-rose-800',
        High: 'bg-amber-50 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300 border-amber-200 dark:border-amber-800',
        Medium: 'bg-blue-50 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300 border-blue-200 dark:border-blue-800',
        Low: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700'
      };
      return `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border ${map[priority] || map.Medium}">${priority}</span>`;
    }

    function getTypeIcon(type) {
      const icons = {
        Story: `<span class="text-emerald-500 inline-flex" title="Story">${getIcon('bookmark', 'w-3.5 h-3.5')}</span>`,
        Task: `<span class="text-sky-500 inline-flex" title="Task">${getIcon('check-square', 'w-3.5 h-3.5')}</span>`,
        Bug: `<span class="text-rose-500 inline-flex" title="Bug">${getIcon('bug', 'w-3.5 h-3.5')}</span>`,
        Feature: `<span class="text-amber-500 inline-flex" title="Feature">${getIcon('star', 'w-3.5 h-3.5')}</span>`,
        Epic: `<span class="text-purple-500 inline-flex" title="Epic">${getIcon('zap', 'w-3.5 h-3.5')}</span>`
      };
      return icons[type] || icons.Task;
    }

    // -------------------- SIDEBAR SPACES & DROPDOWNS --------------------
    function renderSidebarSpaces() {
      const container = document.getElementById('sidebarSpacesList');
      if (appState.spaces.length === 0) {
        container.innerHTML = `
          <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-800 text-center space-y-2 mt-1">
            <p class="text-[11px] text-slate-400">No client spaces yet</p>
            <button onclick="openSpaceModal()" class="w-full py-1.5 px-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-semibold transition cursor-pointer inline-flex items-center justify-center gap-1">
              ${getIcon('plus', 'w-3 h-3')} Add Space
            </button>
          </div>
        `;
        return;
      }

      container.innerHTML = appState.spaces.map(sp => {
        const active = currentActiveSpaceId === sp.id;
        const openCount = appState.tasks.filter(t => t.spaceId === sp.id && t.status !== 'Done').length;
        return `
          <button onclick="openSpaceView('${sp.id}')" title="${sp.name} (${openCount} open)" class="space-nav-btn w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition cursor-pointer ${active ? 'bg-teal-50 dark:bg-teal-950/80 text-teal-700 dark:text-teal-300 font-bold shadow-2xs' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 font-medium'}">
            <span class="flex items-center gap-2.5 min-w-0">
              <span class="w-6 h-6 rounded-lg flex items-center justify-center text-white shrink-0 shadow-2xs" style="background-color:${sp.color}">
                ${getIcon(normalizeSpaceIconName(sp.icon), 'w-3.5 h-3.5')}
              </span>
              <span class="sidebar-hide-when-mini truncate">${sp.name}</span>
            </span>
            <span class="sidebar-hide-when-mini text-[10px] px-1.5 py-0.5 rounded-md ${active ? 'bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}">${openCount}</span>
          </button>
        `;
      }).join('');
    }

    function syncGlobalSelectors() {
      document.getElementById('navTaskCount').textContent = appState.tasks.filter(t => t.status !== 'Done').length;
      document.getElementById('navDealCount').textContent = appState.deals.filter(d => d.stage !== 'Closed Won' && d.stage !== 'Closed Lost').length;
      document.getElementById('navLeadCount').textContent = appState.leads.length;
      renderSidebarSpaces();

      const spaceOptionsAll = `<option value="ALL">All Project Spaces</option>` +
        appState.spaces.map(s => `<option value="${s.id}">[${s.code}] ${s.name}</option>`).join('');

      const spaceOptionsOnly = appState.spaces.length > 0
        ? appState.spaces.map(s => `<option value="${s.id}">[${s.code}] ${s.name}</option>`).join('')
        : `<option value="">-- Create a Space first --</option>`;

      ['taskProjectFilter', 'calendarProjectFilter', 'timeLogFilterProject'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          const prev = el.value;
          el.innerHTML = spaceOptionsAll;
          if ([...el.options].some(o => o.value === prev)) el.value = prev;
        }
      });

      ['taskProjectInput', 'timerProjectSelect', 'logProjectSelect'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          const prev = el.value;
          el.innerHTML = spaceOptionsOnly;
          if ([...el.options].some(o => o.value === prev)) el.value = prev;
        }
      });

      populateTaskDropdown('timerProjectSelect', 'timerTaskSelect');
      populateTaskDropdown('logProjectSelect', 'logTaskSelect');
      updateReminderBell();
    }

    function populateTaskDropdown(spaceSelectId, taskSelectId) {
      const spaceId = document.getElementById(spaceSelectId)?.value;
      const taskSelect = document.getElementById(taskSelectId);
      if (!taskSelect) return;

      const filteredTasks = appState.tasks.filter(t => t.spaceId === spaceId);
      if (filteredTasks.length === 0) {
        taskSelect.innerHTML = `<option value="">No tasks in this space yet</option>`;
      } else {
        taskSelect.innerHTML = filteredTasks.map(t => `<option value="${t.id}">${t.key} — ${t.title}</option>`).join('');
      }
    }

    // -------------------- REMINDERS & NOTIFICATIONS --------------------
    function updateReminderBell() {
      const alertTasks = appState.tasks.filter(t => getReminderStatus(t) !== null);
      const badge = document.getElementById('reminderBadgeCount');
      const list = document.getElementById('reminderPopoverList');

      if (alertTasks.length > 0) {
        badge.textContent = alertTasks.length;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }

      if (alertTasks.length === 0) {
        list.innerHTML = `<div class="p-6 text-center text-xs text-slate-400">All caught up! No active SLA alerts or overdue tasks.</div>`;
        return;
      }

      list.innerHTML = alertTasks.map(t => {
        const sp = getSpaceById(t.spaceId) || { name: 'Space', color: '#64748b' };
        const status = getReminderStatus(t);
        return `
          <div class="p-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition flex items-start justify-between gap-3">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 mb-1">
                <span class="px-1.5 py-0.5 rounded text-[10px] font-bold border ${status.color}">${status.label}</span>
                <span class="text-[11px] font-bold text-slate-500">${t.key}</span>
              </div>
              <p class="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">${t.title}</p>
              <p class="text-[11px] text-slate-400 mt-0.5">${sp.name} • Due: ${t.dueDate}</p>
            </div>
            <button onclick="markTaskDoneQuick('${t.id}')" title="Mark Complete" class="shrink-0 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950 dark:hover:bg-emerald-900 text-emerald-600 dark:text-emerald-300 text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1">
              ${getIcon('check', 'w-3 h-3')} Done
            </button>
          </div>
        `;
      }).join('');
    }

    function toggleReminderPopover() {
      document.getElementById('reminderPopover').classList.toggle('hidden');
    }

    function markTaskDoneQuick(taskId) {
      const task = appState.tasks.find(t => t.id === taskId);
      if (task) {
        task.status = 'Done';
        appendAuditLog('TASK_COMPLETED', 'Task', `Completed ${task.key}: ${task.title}`);
        saveState();
        refreshAllUI();
        showToast(`Marked ${task.key} as Done!`, 'success');
      }
    }

    // -------------------- VIEW 1: EXECUTIVE CRM & OPERATIONS DASHBOARD --------------------
    function renderDashboard() {
      const emptyHero = document.getElementById('emptySpacesOnboarding');
      const activeDash = document.getElementById('activeDashboardContent');

      if (appState.spaces.length === 0 && appState.deals.length === 0 && appState.leads.length === 0) {
        emptyHero.classList.remove('hidden');
        activeDash.classList.add('hidden');
        return;
      }

      emptyHero.classList.add('hidden');
      activeDash.classList.remove('hidden');

      const openPipelineVal = appState.deals
        .filter(d => d.stage !== 'Closed Won' && d.stage !== 'Closed Lost')
        .reduce((s, d) => s + Number(d.value || 0), 0);
      const weightedForecast = appState.deals
        .filter(d => d.stage !== 'Closed Lost')
        .reduce((s, d) => s + (Number(d.value || 0) * (Number(d.probability || 50) / 100)), 0);
      const hotLeadsCount = appState.leads.filter(l => Number(l.score || 0) >= 80).length;
      const totalTasks = appState.tasks.length;
      const completedTasks = appState.tasks.filter(t => t.status === 'Done').length;
      const totalHours = appState.timeLogs.reduce((acc, l) => acc + Number(l.hours || 0), 0);

      const kpis = [
        { id: 'kpi-pipeline', label: 'Open Pipeline', value: formatINR(openPipelineVal), icon: 'indian-rupee', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/60' },
        { id: 'kpi-forecast', label: 'Weighted Forecast', value: formatINR(Math.round(weightedForecast)), icon: 'trending-up', color: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-50 dark:bg-teal-950/60' },
        { id: 'kpi-leads', label: 'Total Leads', value: `${appState.leads.length} (${hotLeadsCount} Hot)`, icon: 'users', color: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-50 dark:bg-sky-950/60' },
        { id: 'kpi-workflows', label: 'Active Workflows', value: appState.workflows.filter(w => w.active).length, icon: 'zap', color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-950/60' },
        { id: 'kpi-tasks', label: 'Tasks Done', value: `${completedTasks} / ${totalTasks}`, icon: 'check-circle', color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-950/60' },
        { id: 'kpi-hours', label: 'Hours Logged', value: `${totalHours.toFixed(1)}h`, icon: 'stopwatch', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950/60' }
      ];

      document.getElementById('dashboardKpiGrid').innerHTML = kpis.map(k => `
        <div data-block-id="${k.id}" class="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between gap-2.5 transition-all">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-11 h-11 rounded-xl ${k.bg} ${k.color} flex items-center justify-center shrink-0">
              ${getIcon(k.icon, 'w-5 h-5')}
            </div>
            <div class="min-w-0">
              <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">${k.label}</p>
              <p class="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-0.5 truncate">${k.value}</p>
            </div>
          </div>
          <span class="drag-grip-badge p-1 rounded-lg text-slate-300 hover:text-teal-600 shrink-0" title="Drag KPI card" data-icon="grip" data-icon-class="w-3.5 h-3.5"></span>
        </div>
      `).join('');

      // AI Headline
      const topDeal = [...appState.deals].filter(d => d.stage !== 'Closed Won' && d.stage !== 'Closed Lost').sort((a, b) => (b.value * b.probability) - (a.value * a.probability))[0];
      if (topDeal) {
        document.getElementById('aiDashboardHeadline').textContent = `Next Best Action: Follow up on "${topDeal.title}" (${formatINR(topDeal.value)} • ${topDeal.probability}% Win Prob.)`;
        document.getElementById('aiDashboardSubtext').textContent = `Account: ${topDeal.company} • Scheduled follow-up: ${topDeal.followUpDate}. WhatsApp + Call engagement indicates high close velocity.`;
      } else {
        document.getElementById('aiDashboardHeadline').textContent = `All active deals are up to date — ${appState.leads.length} leads scored & ready for outreach.`;
      }

      const projTbody = document.getElementById('dashboardProjectTable');
      projTbody.innerHTML = appState.spaces.map(sp => {
        const sTasks = appState.tasks.filter(t => t.spaceId === sp.id);
        const sDone = sTasks.filter(t => t.status === 'Done').length;
        const pct = sTasks.length > 0 ? Math.round((sDone / sTasks.length) * 100) : 0;
        const logged = getSpaceLoggedHours(sp.id);
        const est = sTasks.reduce((s, t) => s + Number(t.estHours || 0), 0);

        return `
          <tr onclick="openSpaceView('${sp.id}')" class="hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition">
            <td class="py-3.5 px-4">
              <div class="flex items-center gap-3">
                <span class="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0" style="background-color:${sp.color}">
                  ${getIcon(normalizeSpaceIconName(sp.icon), 'w-4 h-4')}
                </span>
                <div>
                  <p class="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm">${sp.name}</p>
                  <p class="text-[11px] text-slate-400">Key: ${sp.code}</p>
                </div>
              </div>
            </td>
            <td class="py-3.5 px-4 text-xs font-medium text-slate-600 dark:text-slate-300">
              ${sDone} / ${sTasks.length} Done
            </td>
            <td class="py-3.5 px-4 w-44">
              <div class="flex items-center gap-2">
                <div class="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div class="h-full rounded-full transition-all duration-300" style="width:${pct}%; background-color:${sp.color}"></div>
                </div>
                <span class="text-xs font-semibold text-slate-600 dark:text-slate-300 w-9 text-right">${pct}%</span>
              </div>
            </td>
            <td class="py-3.5 px-4 text-right text-xs font-semibold text-slate-700 dark:text-slate-200">
              ${logged.toFixed(1)}h <span class="text-slate-400 font-normal">/ ${est.toFixed(1)}h</span>
            </td>
          </tr>
        `;
      }).join('');

      const remList = document.getElementById('dashboardRemindersList');
      const reminders = appState.tasks
        .filter(t => t.status !== 'Done')
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
        .slice(0, 6);

      if (reminders.length === 0) {
        remList.innerHTML = `<div class="text-center py-8 text-xs text-slate-400">No pending tasks or reminders!</div>`;
      } else {
        remList.innerHTML = reminders.map(t => {
          const sp = getSpaceById(t.spaceId) || { color: '#64748b' };
          const badge = getReminderStatus(t);
          return `
            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800 flex items-start justify-between gap-2.5">
              <div class="min-w-0">
                <div class="flex items-center gap-1.5 flex-wrap mb-1">
                  <span class="text-[11px] font-bold px-1.5 py-0.5 rounded text-white" style="background-color:${sp.color}">${t.key}</span>
                  ${badge ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded border ${badge.color}">${badge.label}</span>` : ''}
                </div>
                <p class="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">${t.title}</p>
                <p class="text-[11px] text-slate-400 mt-0.5 inline-flex items-center gap-1">${getIcon('calendar', 'w-3 h-3')}Due: ${t.dueDate}</p>
              </div>
              <button onclick="markTaskDoneQuick('${t.id}')" class="shrink-0 p-2 rounded-lg bg-white dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950 text-slate-400 hover:text-emerald-600 border border-slate-200 dark:border-slate-700 transition cursor-pointer" title="Complete Task">
                ${getIcon('check', 'w-3.5 h-3.5')}
              </button>
            </div>
          `;
        }).join('');
      }

      renderDashboardCharts();
      initUniversalBlockDragAndDrop();
    }

    function renderDashboardCharts() {
      if (typeof Chart === 'undefined') return;
      const isDark = appState.theme === 'dark';
      const textColor = isDark ? '#94a3b8' : '#475569';
      const gridColor = isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.2)';

      const ctxHours = document.getElementById('projectHoursChart');
      if (ctxHours) {
        if (projectHoursChartInstance) projectHoursChartInstance.destroy();
        const pipe = appState.pipelines.find(p => p.id === appState.activePipelineId) || appState.pipelines[0];
        const stages = pipe.stages.filter(s => s !== 'Closed Lost');
        const rawVals = stages.map(st => appState.deals.filter(d => d.stage === st).reduce((s, d) => s + Number(d.value || 0), 0));
        const weightedVals = stages.map(st => appState.deals.filter(d => d.stage === st).reduce((s, d) => s + (Number(d.value || 0) * (Number(d.probability || 50) / 100)), 0));

        projectHoursChartInstance = new Chart(ctxHours, {
          type: 'bar',
          data: {
            labels: stages,
            datasets: [
              { label: 'Total Pipeline (₹)', data: rawVals, backgroundColor: '#0d9488', borderRadius: 6 },
              { label: 'AI Weighted Forecast (₹)', data: weightedVals, backgroundColor: '#8b5cf6', borderRadius: 6 }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: textColor, font: { family: 'Alexandria', size: 11 } } } },
            scales: {
              x: { ticks: { color: textColor, font: { family: 'Alexandria', size: 10 } }, grid: { display: false } },
              y: { ticks: { color: textColor, font: { family: 'Alexandria' } }, grid: { color: gridColor } }
            }
          }
        });
      }

      const ctxStatus = document.getElementById('taskStatusChart');
      if (ctxStatus) {
        if (taskStatusChartInstance) taskStatusChartInstance.destroy();
        const hot = appState.leads.filter(l => l.score >= 80).length;
        const warm = appState.leads.filter(l => l.score >= 50 && l.score < 80).length;
        const cold = appState.leads.filter(l => l.score < 50).length;

        taskStatusChartInstance = new Chart(ctxStatus, {
          type: 'doughnut',
          data: {
            labels: ['Hot Leads (80+)', 'Warm Leads (50-79)', 'Cold Leads (<50)'],
            datasets: [{
              data: [hot, warm, cold],
              backgroundColor: ['#10b981', '#f59e0b', '#94a3b8'],
              borderWidth: 0
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '68%',
            plugins: {
              legend: { position: 'bottom', labels: { color: textColor, boxWidth: 10, padding: 12, font: { family: 'Alexandria', size: 11 } } }
            }
          }
        });
      }
    }

    // -------------------- VIEW 1B: DEAL & PIPELINE ENGINE --------------------
    function switchActivePipeline(pipeId) {
      appState.activePipelineId = pipeId;
      saveState();
      renderDealsView();
    }

    function openNewPipelinePrompt() {
      const name = prompt('Enter new Pipeline Name (e.g. Channel Partner Sales):');
      if (!name || !name.trim()) return;
      const stagesRaw = prompt('Enter comma-separated stages:', 'Lead In, Demo Scheduled, Proposal Sent, Negotiation, Closed Won, Closed Lost');
      const stages = (stagesRaw || 'Lead In, Qualified, Proposal Sent, Closed Won, Closed Lost').split(',').map(s => s.trim()).filter(Boolean);
      const id = 'pipe_' + Date.now();
      appState.pipelines.push({ id, name: name.trim(), stages });
      appState.activePipelineId = id;
      appendAuditLog('PIPELINE_CREATED', 'Pipeline', `Created pipeline "${name.trim()}"`);
      saveState();
      renderDealsView();
      showToast(`Created pipeline "${name.trim()}"!`, 'success');
    }

    function setDealViewMode(mode) {
      appState.dealViewMode = mode;
      saveState();
      renderDealsView();
    }

    function renderDealsView() {
      const pipeSel = document.getElementById('activePipelineSelect');
      if (pipeSel) {
        pipeSel.innerHTML = appState.pipelines.map(p => `<option value="${p.id}" ${p.id === appState.activePipelineId ? 'selected' : ''}>${p.name}</option>`).join('');
      }

      const activePipe = appState.pipelines.find(p => p.id === appState.activePipelineId) || appState.pipelines[0];
      const q = (document.getElementById('dealSearchInput')?.value || '').toLowerCase();

      const pipeDeals = appState.deals.filter(d => {
        const matchPipe = (d.pipelineId || 'pipe_b2b') === activePipe.id;
        const matchQ = !q || d.title.toLowerCase().includes(q) || (d.company || '').toLowerCase().includes(q) || (d.contact || '').toLowerCase().includes(q);
        return matchPipe && matchQ;
      });

      const openTotal = pipeDeals.filter(d => d.stage !== 'Closed Lost').reduce((s, d) => s + Number(d.value || 0), 0);
      const weightedTotal = pipeDeals.filter(d => d.stage !== 'Closed Lost').reduce((s, d) => s + (Number(d.value || 0) * (Number(d.probability || 50) / 100)), 0);
      document.getElementById('dealTotalPipelineVal').textContent = formatINR(openTotal);
      document.getElementById('dealWeightedForecastVal').textContent = formatINR(Math.round(weightedTotal));

      const mode = appState.dealViewMode;
      const btnBoard = document.getElementById('btnDealModeBoard');
      const btnList = document.getElementById('btnDealModeList');
      const boardEl = document.getElementById('dealsBoardContainer');
      const listEl = document.getElementById('dealsListContainer');

      if (mode === 'board') {
        btnBoard.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-2xs flex items-center gap-1.5 cursor-pointer';
        btnList.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 cursor-pointer';
        boardEl.classList.remove('hidden');
        listEl.classList.add('hidden');

        boardEl.innerHTML = activePipe.stages.map(stage => {
          const stDeals = pipeDeals.filter(d => d.stage === stage);
          const stageSum = stDeals.reduce((s, d) => s + Number(d.value || 0), 0);
          return `
            <div class="kanban-col bg-slate-100/80 dark:bg-slate-900/70 rounded-2xl p-2.5 border border-slate-200/80 dark:border-slate-800 flex flex-col"
                 ondragover="handleDragOver(event)"
                 ondragleave="handleDragLeave(event)"
                 ondrop="handleDropDeal(event, '${stage}')">
              <div class="px-1.5 mb-2.5">
                <div class="flex items-center justify-between">
                  <span class="text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 truncate">${stage}</span>
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 shadow-2xs">${stDeals.length}</span>
                </div>
                <p class="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">${formatINR(stageSum)}</p>
              </div>
              <div class="space-y-2.5 flex-1">
                ${stDeals.map(d => {
                  const itemsCount = (d.quoteItems || []).length;
                  return `
                    <div draggable="true"
                         ondragstart="handleDragDealStart(event, '${d.id}')"
                         ondragend="handleDragEnd(event)"
                         onclick="openObjectRecordView('deal', '${d.id}')"
                         class="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md cursor-pointer transition space-y-2">
                      <div class="flex items-center justify-between gap-1.5">
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 truncate">${d.company}</span>
                        <span class="text-[10px] font-bold text-purple-600 dark:text-purple-400 shrink-0">${d.probability}% AI</span>
                      </div>
                      <p class="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-snug">${d.title}</p>
                      <div class="flex items-center justify-between">
                        <span class="text-xs font-bold text-emerald-600 dark:text-emerald-400">${formatINR(d.value)}</span>
                        <span class="text-[10px] text-slate-400">${(d.associatedContactIds || []).length} contact(s)</span>
                      </div>
                      <div class="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                        <div class="flex items-center gap-1" onclick="event.stopPropagation()">
                          <button onclick="quickOmnichannelLog('deal_${d.id}', '${d.title}', 'WhatsApp', '${d.contact}')" class="p-1 rounded bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950 text-emerald-600 cursor-pointer" title="Log WhatsApp">${getIcon('message-circle', 'w-3 h-3')}</button>
                          <button onclick="quickOmnichannelLog('deal_${d.id}', '${d.title}', 'Call', '${d.contact}')" class="p-1 rounded bg-sky-50 hover:bg-sky-100 dark:bg-sky-950 text-sky-600 cursor-pointer" title="Click-to-Call Log">${getIcon('phone', 'w-3 h-3')}</button>
                          <button onclick="openObjectRecordView('deal', '${d.id}')" class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">Open Record</button>
                        </div>
                        <span class="text-[10px] text-slate-400">${d.followUpDate || ''}</span>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('');
      } else {
        btnList.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-2xs flex items-center gap-1.5 cursor-pointer';
        btnBoard.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 cursor-pointer';
        listEl.classList.remove('hidden');
        boardEl.classList.add('hidden');

        document.getElementById('dealsTableBody').innerHTML = pipeDeals.map(d => {
          const weighted = Math.round(Number(d.value || 0) * (Number(d.probability || 50) / 100));
          return `
            <tr onclick="openObjectRecordView('deal', '${d.id}')" class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition cursor-pointer">
              <td class="py-3.5 px-4">
                <p class="font-semibold text-slate-900 dark:text-white">${d.title}</p>
                <p class="text-[11px] text-slate-400">${(d.quoteItems || []).length} product line item(s)</p>
              </td>
              <td class="py-3.5 px-4">
                <p class="font-semibold text-xs">${d.company}</p>
                <p class="text-[11px] text-slate-400">${(d.associatedContactIds || []).length} associated contact(s)</p>
              </td>
              <td class="py-3.5 px-4" onclick="event.stopPropagation()">
                <select onchange="updateDealStage('${d.id}', this.value)" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  ${activePipe.stages.map(st => `<option value="${st}" ${d.stage === st ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
              </td>
              <td class="py-3.5 px-4 font-bold text-xs text-purple-600 dark:text-purple-400">${d.probability}%</td>
              <td class="py-3.5 px-4 text-right font-bold text-emerald-600 dark:text-emerald-400">${formatINR(d.value)}</td>
              <td class="py-3.5 px-4 text-right font-semibold text-xs text-slate-600 dark:text-slate-300">${formatINR(weighted)}</td>
              <td class="py-3.5 px-4 text-right whitespace-nowrap" onclick="event.stopPropagation()">
                <div class="inline-flex items-center gap-1">
                  <button onclick="openObjectRecordView('deal', '${d.id}')" class="px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-[11px] font-semibold cursor-pointer">Open Record</button>
                  <button onclick="deleteDeal('${d.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 cursor-pointer">${getIcon('trash', 'w-3.5 h-3.5')}</button>
                </div>
              </td>
            </tr>
          `;
        }).join('');
      }
    }

    // -------------------- UNIVERSAL HUBSPOT-STYLE 3-COLUMN RECORD ENGINE (DEALS, CONTACTS, SPACES, TASKS) --------------------
    function getRecordEntity(type, id) {
      if (type === 'deal') return appState.deals.find(x => x.id === id) || null;
      if (type === 'contact') return appState.leads.find(x => x.id === id) || null;
      if (type === 'space') return appState.spaces.find(x => x.id === id) || null;
      if (type === 'task') return appState.tasks.find(x => x.id === id) || null;
      return null;
    }

    function normalizeRecordFields(type, rec) {
      rec.owner = rec.owner || (appState.auth?.user?.name || 'Workspace Member');
      rec.customProperties = rec.customProperties || rec.customFields || {};
      ensureObjectCustomPropertiesFromSchema(type, rec);
      rec.associatedContactIds = Array.isArray(rec.associatedContactIds) ? rec.associatedContactIds : [];
      rec.associatedDealIds = Array.isArray(rec.associatedDealIds) ? rec.associatedDealIds : [];
      rec.associatedSpaceIds = Array.isArray(rec.associatedSpaceIds) ? rec.associatedSpaceIds : [];
      rec.associatedTaskIds = Array.isArray(rec.associatedTaskIds) ? rec.associatedTaskIds : [];
      rec.createdAt = rec.createdAt || TODAY_STR;

      if (type === 'deal') {
        rec.dealType = rec.dealType || 'New Business';
        rec.priority = rec.priority || 'High';
        rec.closedLostReason = rec.closedLostReason || '';
        if (rec.associatedContactIds.length === 0 && appState.leads.length > 0) {
          const match = appState.leads.find(l =>
            (rec.company && l.company && l.company.toLowerCase().includes(rec.company.toLowerCase().slice(0, 6))) ||
            (rec.contact && rec.contact.toLowerCase().includes(l.name.toLowerCase()))
          );
          if (match) rec.associatedContactIds.push(match.id);
        }
      } else if (type === 'contact') {
        rec.lifecycleStage = rec.lifecycleStage || 'Lead';
        rec.leadStatus = rec.leadStatus || 'Open';
        // Sync reverse deal associations automatically
        appState.deals.forEach(d => {
          if ((d.associatedContactIds || []).includes(rec.id) && !rec.associatedDealIds.includes(d.id)) {
            rec.associatedDealIds.push(d.id);
          }
        });
      } else if (type === 'space') {
        rec.accountStatus = rec.accountStatus || 'Active Client';
        rec.industry = rec.industry || 'Technology & SaaS';
        appState.deals.forEach(d => {
          if ((d.associatedSpaceIds || []).includes(rec.id) && !rec.associatedDealIds.includes(d.id)) {
            rec.associatedDealIds.push(d.id);
          }
        });
      } else if (type === 'task') {
        if (rec.spaceId && !rec.associatedSpaceIds.includes(rec.spaceId)) {
          rec.associatedSpaceIds.push(rec.spaceId);
        }
      }
    }

    function openObjectRecordView(type, id) {
      const rec = getRecordEntity(type, id);
      if (!rec) return;
      normalizeRecordFields(type, rec);

      currentRecordContext = { type, id };
      const typeLabels = { deal: 'Deal Record', contact: 'Contact Record', space: 'Company / Space Record', task: 'Task / Ticket Record' };
      const backLabels = { deal: 'Back to Deals Pipeline', contact: 'Back to Leads & Contacts', space: 'Back to Client Spaces', task: 'Back to All Tasks' };

      document.getElementById('pageTitle').textContent = `${rec.title || rec.name} — ${typeLabels[type]}`;
      document.getElementById('recordTypePill').textContent = type.toUpperCase();
      document.getElementById('recordBackLabel').textContent = backLabels[type] || 'Back';
      document.getElementById('orAboutHeading').textContent = `About this ${type}`;

      document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
      document.getElementById('view-object-record').classList.remove('hidden');

      renderObjectRecordView();
    }

    function navigateBackFromRecord() {
      const type = currentRecordContext?.type;
      currentRecordContext = null;
      if (type === 'deal') switchTab('deals');
      else if (type === 'contact') switchTab('leads');
      else if (type === 'space') switchTab('dashboard');
      else if (type === 'task') switchTab('tasks');
      else switchTab('dashboard');
    }

    function setObjectRecordTab(tab) {
      currentObjectRecordTab = tab;
      const btnOv = document.getElementById('btnOrTabOverview');
      const btnAc = document.getElementById('btnOrTabActivities');
      const hlCard = document.getElementById('orOverviewHighlightsCard');
      if (tab === 'overview') {
        btnOv.className = 'py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white transition cursor-pointer';
        btnAc.className = 'py-2 rounded-xl text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 transition cursor-pointer';
        hlCard.classList.remove('hidden');
      } else {
        btnAc.className = 'py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white transition cursor-pointer';
        btnOv.className = 'py-2 rounded-xl text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 transition cursor-pointer';
        hlCard.classList.add('hidden');
      }
    }

    function renderObjectRecordView() {
      if (!currentRecordContext) return;
      const { type, id } = currentRecordContext;
      const rec = getRecordEntity(type, id);
      if (!rec) return;

      const timelineKey = `${type === 'contact' ? 'lead' : type}_${rec.id}`;
      const activities = appState.timelines[timelineKey] || [];

      const iconEl = document.getElementById('orHeaderIcon');
      const titleInput = document.getElementById('orPrimaryTitleInput');
      const subLabel = document.getElementById('orSubtitleLabel');
      const quickMeta = document.getElementById('orQuickMetaBox');
      const propsList = document.getElementById('orPropertiesFormList');
      const customPropEntries = Object.entries(rec.customProperties || {});

      if (type === 'deal') {
        const pipe = appState.pipelines.find(p => p.id === (rec.pipelineId || appState.activePipelineId)) || appState.pipelines[0];
        iconEl.innerHTML = getIcon('indian-rupee', 'w-5 h-5');
        titleInput.value = rec.title;
        subLabel.innerHTML = `Amount: <strong class="text-emerald-600 dark:text-emerald-400">${formatINR(rec.value)}</strong>`;
        quickMeta.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="text-slate-400">Close Date:</span>
            <input type="date" value="${rec.followUpDate || TODAY_STR}" onchange="updateUniversalObjectField('followUpDate', this.value)" class="px-2 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium" />
          </div>
          <div class="flex items-center justify-between gap-2">
            <span class="text-slate-400">Pipeline:</span>
            <select onchange="updateUniversalDealPipeline(this.value)" class="max-w-[155px] px-2 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold truncate">
              ${appState.pipelines.map(p => `<option value="${p.id}" ${p.id === pipe.id ? 'selected' : ''}>${p.name}</option>`).join('')}
            </select>
          </div>
          <div class="flex items-center justify-between gap-2">
            <span class="text-slate-400">Deal Stage:</span>
            <select onchange="updateDealStage('${rec.id}', this.value)" class="max-w-[155px] px-2 py-1 rounded-lg bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 text-xs font-bold truncate">
              ${pipe.stages.map(st => `<option value="${st}" ${st === rec.stage ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </div>
        `;
        propsList.innerHTML = `
          <div><label class="block text-[11px] text-slate-400 mb-1">Deal owner</label><input type="text" value="${rec.owner || ''}" onchange="updateUniversalObjectField('owner', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold" /></div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Amount (₹)</label><input type="number" step="500" value="${rec.value || 0}" onchange="updateUniversalObjectField('value', parseFloat(this.value) || 0)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold text-emerald-600" /></div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Deal Type</label>
            <select onchange="updateUniversalObjectField('dealType', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold">
              ${['New Business', 'Cross Sell', 'Upsell / Expansion', 'Annual Renewal'].map(opt => `<option value="${opt}" ${rec.dealType === opt ? 'selected' : ''}>${opt}</option>`).join('')}
            </select>
          </div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Priority</label>
            <select onchange="updateUniversalObjectField('priority', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold">
              ${['Critical', 'High', 'Medium', 'Low'].map(opt => `<option value="${opt}" ${rec.priority === opt ? 'selected' : ''}>${opt}</option>`).join('')}
            </select>
          </div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Win Probability (%)</label><input type="number" min="0" max="100" value="${rec.probability ?? 60}" onchange="updateUniversalObjectField('probability', Math.min(100, Math.max(0, parseInt(this.value) || 0)))" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold text-purple-600" /></div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Closed Lost Reason</label><input type="text" placeholder="--" value="${rec.closedLostReason || ''}" onchange="updateUniversalObjectField('closedLostReason', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" /></div>
        `;
        document.getElementById('orHighlightBadge').textContent = `${rec.probability}% AI Win Prob.`;
        document.getElementById('orHl1Label').textContent = 'Create Date';
        document.getElementById('orHl1Val').textContent = rec.createdAt;
        document.getElementById('orHl2Label').textContent = 'Deal Stage';
        document.getElementById('orHl2Val').textContent = rec.stage;
        document.getElementById('orHl3Label').textContent = 'Last Activity';
        document.getElementById('orHl3Val').textContent = activities[0]?.time || '--';
        document.getElementById('orCardQuoteItems').classList.remove('hidden');
      } else if (type === 'contact') {
        iconEl.innerHTML = getIcon('user', 'w-5 h-5');
        titleInput.value = rec.name;
        subLabel.textContent = `${rec.title || 'Contact'} at ${rec.company || 'Company'}`;
        quickMeta.innerHTML = `
          <div class="flex items-center justify-between gap-2"><span class="text-slate-400">Email:</span><span class="font-semibold truncate">${rec.email || '--'}</span></div>
          <div class="flex items-center justify-between gap-2"><span class="text-slate-400">Phone:</span><span class="font-semibold">${rec.phone || '--'}</span></div>
          <div class="flex items-center justify-between gap-2"><span class="text-slate-400">Lifecycle:</span>
            <select onchange="updateUniversalObjectField('lifecycleStage', this.value)" class="px-2 py-1 rounded-lg bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 font-bold text-xs">
              ${['Subscriber', 'Lead', 'Marketing Qualified', 'Sales Qualified', 'Opportunity', 'Customer'].map(st => `<option value="${st}" ${rec.lifecycleStage === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </div>
        `;
        propsList.innerHTML = `
          <div><label class="block text-[11px] text-slate-400 mb-1">Contact owner</label><input type="text" value="${rec.owner || ''}" onchange="updateUniversalObjectField('owner', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold" /></div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Email Address</label><input type="email" value="${rec.email || ''}" onchange="updateUniversalObjectField('email', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium" /></div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Phone / WhatsApp</label><input type="text" value="${rec.phone || ''}" onchange="updateUniversalObjectField('phone', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium" /></div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Company Name</label><input type="text" value="${rec.company || ''}" onchange="updateUniversalObjectField('company', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold" /></div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Job Title</label><input type="text" value="${rec.title || ''}" onchange="updateUniversalObjectField('title', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" /></div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Lead Status</label>
            <select onchange="updateUniversalObjectField('leadStatus', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold">
              ${['New', 'Open', 'In Progress', 'Connected', 'Qualified', 'Unqualified'].map(st => `<option value="${st}" ${rec.leadStatus === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </div>
          <div><label class="block text-[11px] text-slate-400 mb-1">AI Lead Score (0-100)</label><input type="number" min="0" max="100" value="${rec.score ?? 75}" onchange="updateUniversalObjectField('score', Math.min(100, Math.max(0, parseInt(this.value) || 0)))" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold text-emerald-600" /></div>
        `;
        document.getElementById('orHighlightBadge').textContent = `${rec.score || 75} / 100 AI Lead Score`;
        document.getElementById('orHl1Label').textContent = 'Create Date';
        document.getElementById('orHl1Val').textContent = rec.createdAt;
        document.getElementById('orHl2Label').textContent = 'Lifecycle Stage';
        document.getElementById('orHl2Val').textContent = rec.lifecycleStage;
        document.getElementById('orHl3Label').textContent = 'Last Contacted';
        document.getElementById('orHl3Val').textContent = activities[0]?.time || '--';
        document.getElementById('orCardQuoteItems').classList.add('hidden');
      } else if (type === 'space') {
        iconEl.innerHTML = getIcon('briefcase', 'w-5 h-5');
        titleInput.value = rec.name;
        subLabel.textContent = `Space Key: ${rec.code} • ${rec.industry || 'Enterprise Account'}`;
        quickMeta.innerHTML = `
          <div class="flex items-center justify-between gap-2"><span class="text-slate-400">Space Key:</span><span class="font-bold">${rec.code}</span></div>
          <div class="flex items-center justify-between gap-2"><span class="text-slate-400">Account Status:</span>
            <select onchange="updateUniversalObjectField('accountStatus', this.value)" class="px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-xs">
              ${['Active Client', 'Onboarding', 'Prospect', 'Retainer', 'Churned'].map(st => `<option value="${st}" ${rec.accountStatus === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </div>
        `;
        propsList.innerHTML = `
          <div><label class="block text-[11px] text-slate-400 mb-1">Account Owner</label><input type="text" value="${rec.owner || ''}" onchange="updateUniversalObjectField('owner', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold" /></div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Industry</label><input type="text" value="${rec.industry || ''}" onchange="updateUniversalObjectField('industry', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" /></div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Description</label><textarea rows="2" onchange="updateUniversalObjectField('desc', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">${rec.desc || ''}</textarea></div>
        `;
        const spaceTasks = appState.tasks.filter(t => t.spaceId === rec.id);
        document.getElementById('orHighlightBadge').textContent = `${getSpaceLoggedHours(rec.id).toFixed(1)}h Logged`;
        document.getElementById('orHl1Label').textContent = 'Create Date';
        document.getElementById('orHl1Val').textContent = rec.createdAt;
        document.getElementById('orHl2Label').textContent = 'Active Tasks';
        document.getElementById('orHl2Val').textContent = `${spaceTasks.length} Tasks`;
        document.getElementById('orHl3Label').textContent = 'Last Activity';
        document.getElementById('orHl3Val').textContent = activities[0]?.time || '--';
        document.getElementById('orCardQuoteItems').classList.add('hidden');
      } else if (type === 'task') {
        iconEl.innerHTML = getIcon('check-square', 'w-5 h-5');
        titleInput.value = rec.title;
        subLabel.textContent = `${rec.key} • Due ${rec.dueDate}`;
        quickMeta.innerHTML = `
          <div class="flex items-center justify-between gap-2"><span class="text-slate-400">Due Date:</span><input type="date" value="${rec.dueDate}" onchange="updateUniversalObjectField('dueDate', this.value)" class="px-2 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs" /></div>
          <div class="flex items-center justify-between gap-2"><span class="text-slate-400">Status:</span>
            <select onchange="updateTaskStatus('${rec.id}', this.value)" class="px-2 py-1 rounded-lg bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 font-bold text-xs">
              ${['Backlog', 'To Do', 'In Progress', 'In Review', 'Done'].map(st => `<option value="${st}" ${rec.status === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </div>
        `;
        propsList.innerHTML = `
          <div><label class="block text-[11px] text-slate-400 mb-1">Assignee / Owner</label><input type="text" value="${rec.owner || ''}" onchange="updateUniversalObjectField('owner', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold" /></div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Priority</label>
            <select onchange="updateUniversalObjectField('priority', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold">
              ${['Critical', 'High', 'Medium', 'Low'].map(opt => `<option value="${opt}" ${rec.priority === opt ? 'selected' : ''}>${opt}</option>`).join('')}
            </select>
          </div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Estimated Hours</label><input type="number" step="0.5" value="${rec.estHours || 2}" onchange="updateUniversalObjectField('estHours', parseFloat(this.value) || 1)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold" /></div>
          <div><label class="block text-[11px] text-slate-400 mb-1">Notes</label><textarea rows="2" onchange="updateUniversalObjectField('notes', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">${rec.notes || ''}</textarea></div>
        `;
        document.getElementById('orHighlightBadge').textContent = `${getTaskLoggedHours(rec.id).toFixed(1)}h / ${rec.estHours}h`;
        document.getElementById('orHl1Label').textContent = 'Create Date';
        document.getElementById('orHl1Val').textContent = rec.createdAt;
        document.getElementById('orHl2Label').textContent = 'Status';
        document.getElementById('orHl2Val').textContent = rec.status;
        document.getElementById('orHl3Label').textContent = 'Priority';
        document.getElementById('orHl3Val').textContent = rec.priority;
        document.getElementById('orCardQuoteItems').classList.add('hidden');
      }

      // Append Custom Properties to Left Column
      propsList.innerHTML += customPropEntries.map(([k, v]) => `
        <div class="pt-2 border-t border-slate-100 dark:border-slate-800">
          <div class="flex items-center justify-between mb-1">
            <label class="text-[11px] font-semibold text-teal-600 dark:text-teal-400">${k}</label>
            <button type="button" onclick="deleteUniversalCustomProperty('${k}')" class="text-[10px] text-rose-500 hover:underline cursor-pointer">Remove</button>
          </div>
          <input type="text" value="${v}" onchange="updateUniversalCustomProperty('${k}', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium" />
        </div>
      `).join('');

      // Center Pane Activities Feed
      const qAct = (document.getElementById('orActivitySearchInput')?.value || '').toLowerCase();
      const chAct = document.getElementById('orActivityFilterSelect')?.value || 'ALL';
      const filteredActs = activities.filter(a => {
        const matchQ = !qAct || a.note.toLowerCase().includes(qAct) || a.channel.toLowerCase().includes(qAct);
        const matchC = chAct === 'ALL' || a.channel === chAct;
        return matchQ && matchC;
      });

      document.getElementById('orActivitiesFeed').innerHTML = filteredActs.length === 0
        ? `<div class="p-6 rounded-xl bg-slate-50 dark:bg-slate-800/40 text-center text-xs text-slate-400">No activities recorded yet. Use Note, Email, Call, Meeting, or WhatsApp above to log interactions.</div>`
        : filteredActs.map(item => `
          <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800 space-y-1.5">
            <div class="flex items-center justify-between">
              <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300">${item.channel}</span>
              <span class="text-[11px] text-slate-400">${item.time}</span>
            </div>
            <p class="text-xs text-slate-800 dark:text-slate-100 leading-relaxed">${item.note}</p>
          </div>
        `).join('');

      // Right Pane Universal Associations (Hide same-type association card)
      document.getElementById('orCardAssocContacts')?.classList.toggle('hidden', type === 'contact');
      document.getElementById('orCardAssocDeals')?.classList.toggle('hidden', type === 'deal');
      document.getElementById('orCardAssocSpaces')?.classList.toggle('hidden', type === 'space');
      document.getElementById('orCardAssocTasks')?.classList.toggle('hidden', type === 'task');

      // 1. Contacts
      const assocContacts = (rec.associatedContactIds || []).map(cid => appState.leads.find(l => l.id === cid)).filter(Boolean);
      document.getElementById('orAssocContactsCount').textContent = assocContacts.length;
      document.getElementById('orAssocContactsList').innerHTML = assocContacts.length === 0
        ? `<p class="text-[11px] text-slate-400">See the people associated with this record.</p>`
        : assocContacts.map(c => `
          <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
            <button onclick="openObjectRecordView('contact', '${c.id}')" class="text-left min-w-0 cursor-pointer">
              <p class="font-bold text-teal-600 dark:text-teal-400 hover:underline truncate">${c.name}</p>
              <p class="text-[10px] text-slate-400 truncate">${c.email || c.phone || c.title}</p>
            </button>
            <button onclick="unlinkUniversalAssociation('contact', '${c.id}')" class="text-slate-400 hover:text-rose-500 text-xs cursor-pointer">✕</button>
          </div>
        `).join('');

      // 2. Deals
      const assocDeals = (rec.associatedDealIds || []).map(did => appState.deals.find(d => d.id === did)).filter(Boolean);
      document.getElementById('orAssocDealsCount').textContent = assocDeals.length;
      document.getElementById('orAssocDealsList').innerHTML = assocDeals.length === 0
        ? `<p class="text-[11px] text-slate-400">Associate sales deals & revenue opportunities.</p>`
        : assocDeals.map(d => `
          <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
            <button onclick="openObjectRecordView('deal', '${d.id}')" class="text-left min-w-0 cursor-pointer">
              <p class="font-bold text-emerald-600 dark:text-emerald-400 hover:underline truncate">${d.title}</p>
              <p class="text-[10px] text-slate-400">${formatINR(d.value)} • ${d.stage}</p>
            </button>
            <button onclick="unlinkUniversalAssociation('deal', '${d.id}')" class="text-slate-400 hover:text-rose-500 text-xs cursor-pointer">✕</button>
          </div>
        `).join('');

      // 3. Companies & Client Spaces
      const assocSpaces = (rec.associatedSpaceIds || []).map(sid => getSpaceById(sid)).filter(Boolean);
      document.getElementById('orAssocSpacesCount').textContent = assocSpaces.length;
      document.getElementById('orAssocSpacesList').innerHTML = assocSpaces.length === 0
        ? `<p class="text-[11px] text-slate-400">Associate a Client Space or company workspace.</p>`
        : assocSpaces.map(sp => `
          <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
            <button onclick="openObjectRecordView('space', '${sp.id}')" class="font-bold text-teal-600 dark:text-teal-400 hover:underline truncate cursor-pointer">${sp.name} (${sp.code})</button>
            <button onclick="unlinkUniversalAssociation('space', '${sp.id}')" class="text-slate-400 hover:text-rose-500 text-xs cursor-pointer">✕</button>
          </div>
        `).join('');

      // 4. Tasks & Tickets
      const assocTasks = (rec.associatedTaskIds || []).map(tid => appState.tasks.find(t => t.id === tid)).filter(Boolean);
      document.getElementById('orAssocTasksCount').textContent = assocTasks.length;
      document.getElementById('orAssocTasksList').innerHTML = assocTasks.length === 0
        ? `<p class="text-[11px] text-slate-400">Track delivery tasks or tickets associated here.</p>`
        : assocTasks.map(t => `
          <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
            <button onclick="openObjectRecordView('task', '${t.id}')" class="text-left min-w-0 cursor-pointer">
              <p class="font-bold text-slate-800 dark:text-slate-100 hover:underline truncate">${t.key}: ${t.title}</p>
              <p class="text-[10px] text-slate-400">${t.status} • Due ${t.dueDate}</p>
            </button>
            <button onclick="unlinkUniversalAssociation('task', '${t.id}')" class="text-slate-400 hover:text-rose-500 text-xs cursor-pointer">✕</button>
          </div>
        `).join('');

      // 5. Quote Line Items (Deals)
      if (type === 'deal') {
        const qItems = rec.quoteItems || [];
        document.getElementById('orQuoteItemsCount').textContent = qItems.length;
        document.getElementById('orQuoteItemsList').innerHTML = qItems.length === 0
          ? `<p class="text-[11px] text-slate-400">Add quote line items to this deal.</p>`
          : qItems.map((it, idx) => `
            <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <p class="font-semibold text-slate-800 dark:text-slate-100 truncate">${it.name}</p>
                <p class="text-[10px] text-emerald-600 font-bold">${it.qty} × ${formatINR(it.price)}</p>
              </div>
              <button onclick="removeDealQuoteItem(${idx})" class="text-slate-400 hover:text-rose-500 text-xs cursor-pointer">✕</button>
            </div>
          `).join('');
      }
    }

    function updateUniversalObjectTitle(val) {
      if (!currentRecordContext || !val.trim()) return;
      const { type, id } = currentRecordContext;
      const rec = getRecordEntity(type, id);
      if (!rec) return;
      if (type === 'contact' || type === 'space') rec.name = val.trim();
      else rec.title = val.trim();
      saveState();
      refreshAllUI();
      showToast('Record title updated!', 'success');
    }

    function updateUniversalObjectField(field, value) {
      if (!currentRecordContext) return;
      const { type, id } = currentRecordContext;
      const rec = getRecordEntity(type, id);
      if (!rec) return;
      rec[field] = value;
      appendAuditLog('PROPERTY_UPDATED', type.toUpperCase(), `Updated ${field} on "${rec.title || rec.name}"`);
      saveState();
      refreshAllUI();
      showToast('Property updated!', 'success');
    }

    function updateUniversalDealPipeline(newPipeId) {
      if (!currentRecordContext || currentRecordContext.type !== 'deal') return;
      const rec = getRecordEntity('deal', currentRecordContext.id);
      const pipe = appState.pipelines.find(p => p.id === newPipeId);
      if (!rec || !pipe) return;
      rec.pipelineId = pipe.id;
      rec.stage = pipe.stages[0];
      saveState();
      refreshAllUI();
    }

    function openAddObjectPropertyPrompt() {
      if (!currentRecordContext) return;
      const { type, id } = currentRecordContext;
      const rec = getRecordEntity(type, id);
      if (!rec) return;
      const propName = prompt(`Enter new Custom Property Name for ${type} (e.g. GSTIN, LinkedIn, Budget):`);
      if (!propName || !propName.trim()) return;
      const propVal = prompt(`Enter value for "${propName.trim()}":`, '');
      rec.customProperties = rec.customProperties || {};
      rec.customProperties[propName.trim()] = (propVal || '').trim();
      if (type === 'contact') rec.customFields = rec.customProperties;
      appendAuditLog('CUSTOM_PROPERTY_ADDED', type.toUpperCase(), `Added property "${propName.trim()}"`);
      saveState();
      renderObjectRecordView();
      showToast(`Added property "${propName.trim()}"!`, 'success');
    }

    function updateUniversalCustomProperty(key, val) {
      if (!currentRecordContext) return;
      const { type, id } = currentRecordContext;
      const rec = getRecordEntity(type, id);
      if (!rec) return;
      rec.customProperties = rec.customProperties || {};
      rec.customProperties[key] = val;
      if (type === 'contact') rec.customFields = rec.customProperties;
      saveState();
      showToast(`Updated "${key}"`, 'success');
    }

    function deleteUniversalCustomProperty(key) {
      if (!currentRecordContext) return;
      const { type, id } = currentRecordContext;
      const rec = getRecordEntity(type, id);
      if (!rec || !rec.customProperties) return;
      delete rec.customProperties[key];
      if (type === 'contact') rec.customFields = rec.customProperties;
      saveState();
      renderObjectRecordView();
      showToast(`Removed property "${key}"`, 'info');
    }

    function openRecordQuickActivityComposer(channel) {
      document.getElementById('orActivityChannelSelect').value = channel;
      document.getElementById('orActivityNoteInput')?.focus();
    }

    function handleObjectRecordActivitySubmit(e) {
      e.preventDefault();
      if (!currentRecordContext) return;
      const { type, id } = currentRecordContext;
      const rec = getRecordEntity(type, id);
      if (!rec) return;
      const channel = document.getElementById('orActivityChannelSelect').value;
      const note = document.getElementById('orActivityNoteInput').value.trim();
      if (!note) return;

      const key = `${type === 'contact' ? 'lead' : type}_${rec.id}`;
      appState.timelines[key] = appState.timelines[key] || [];
      appState.timelines[key].unshift({
        id: 'tl_' + Date.now(),
        channel,
        note,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + TODAY_STR
      });
      document.getElementById('orActivityNoteInput').value = '';
      appendAuditLog(`${type.toUpperCase()}_${channel.toUpperCase()}`, type.toUpperCase(), `Logged ${channel} on "${rec.title || rec.name}"`);
      saveState();
      renderObjectRecordView();
      showToast(`${channel} logged!`, 'success');
    }

    function openAssociateObjectModal(targetType) {
      document.getElementById('associateObjectType').value = targetType;
      const sel = document.getElementById('associateRecordSelect');
      const titleEl = document.getElementById('associateModalTitle');
      const labelEl = document.getElementById('associateSelectLabel');

      if (targetType === 'contact') {
        titleEl.textContent = 'Associate Contact';
        labelEl.textContent = 'Choose Lead / Contact';
        sel.innerHTML = appState.leads.length
          ? appState.leads.map(l => `<option value="${l.id}">${l.name} (${l.company} • ${l.email || l.phone})</option>`).join('')
          : `<option value="">No contacts yet — click "+ Create New Instead"</option>`;
      } else if (targetType === 'deal') {
        titleEl.textContent = 'Associate Deal';
        labelEl.textContent = 'Choose Sales Deal';
        sel.innerHTML = appState.deals.length
          ? appState.deals.map(d => `<option value="${d.id}">${d.title} (${formatINR(d.value)} • ${d.stage})</option>`).join('')
          : `<option value="">No deals yet — click "+ Create New Instead"</option>`;
      } else if (targetType === 'space') {
        titleEl.textContent = 'Associate Company / Client Space';
        labelEl.textContent = 'Choose Client Space';
        sel.innerHTML = appState.spaces.length
          ? appState.spaces.map(s => `<option value="${s.id}">[${s.code}] ${s.name}</option>`).join('')
          : `<option value="">No spaces yet — click "+ Create New Instead"</option>`;
      } else if (targetType === 'task') {
        titleEl.textContent = 'Associate Task / Ticket';
        labelEl.textContent = 'Choose Task';
        sel.innerHTML = appState.tasks.length
          ? appState.tasks.map(t => `<option value="${t.id}">${t.key} — ${t.title}</option>`).join('')
          : `<option value="">No tasks yet — click "+ Create New Instead"</option>`;
      }

      const m = document.getElementById('associateModal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeAssociateModal() {
      const m = document.getElementById('associateModal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function createNewFromAssociation() {
      const targetType = document.getElementById('associateObjectType').value;
      closeAssociateModal();
      if (targetType === 'contact') openLeadModal();
      if (targetType === 'deal') openDealModal();
      if (targetType === 'space') openSpaceModal();
      if (targetType === 'task') openTaskModal();
    }

    function handleAssociateSubmit(e) {
      e.preventDefault();
      if (!currentRecordContext) return;
      const { type, id } = currentRecordContext;
      const rec = getRecordEntity(type, id);
      const targetType = document.getElementById('associateObjectType').value;
      const targetId = document.getElementById('associateRecordSelect').value;
      if (!rec || !targetId) {
        closeAssociateModal();
        return;
      }

      const fieldMap = { contact: 'associatedContactIds', deal: 'associatedDealIds', space: 'associatedSpaceIds', task: 'associatedTaskIds' };
      const arrField = fieldMap[targetType];
      if (arrField) {
        rec[arrField] = rec[arrField] || [];
        if (!rec[arrField].includes(targetId)) rec[arrField].push(targetId);
      }

      // Maintain bi-directional link between Contact & Deal
      if (type === 'contact' && targetType === 'deal') {
        const d = getRecordEntity('deal', targetId);
        if (d) {
          d.associatedContactIds = d.associatedContactIds || [];
          if (!d.associatedContactIds.includes(rec.id)) d.associatedContactIds.push(rec.id);
        }
      } else if (type === 'deal' && targetType === 'contact') {
        const c = getRecordEntity('contact', targetId);
        if (c) {
          c.associatedDealIds = c.associatedDealIds || [];
          if (!c.associatedDealIds.includes(rec.id)) c.associatedDealIds.push(rec.id);
        }
      }

      appendAuditLog('RECORD_ASSOCIATED', type.toUpperCase(), `Associated ${targetType} (${targetId}) with "${rec.title || rec.name}"`);
      saveState();
      closeAssociateModal();
      renderObjectRecordView();
      showToast('Record associated!', 'success');
    }

    function unlinkUniversalAssociation(targetType, targetId) {
      if (!currentRecordContext) return;
      const { type, id } = currentRecordContext;
      const rec = getRecordEntity(type, id);
      if (!rec) return;
      const fieldMap = { contact: 'associatedContactIds', deal: 'associatedDealIds', space: 'associatedSpaceIds', task: 'associatedTaskIds' };
      const arrField = fieldMap[targetType];
      if (arrField) rec[arrField] = (rec[arrField] || []).filter(x => x !== targetId);
      saveState();
      renderObjectRecordView();
      showToast('Association removed.', 'info');
    }

    function openAddDealQuoteItemPrompt() {
      if (!currentRecordContext || currentRecordContext.type !== 'deal') return;
      const deal = getRecordEntity('deal', currentRecordContext.id);
      if (!deal) return;
      const name = prompt('Product / Service Line Item Name:');
      if (!name || !name.trim()) return;
      const price = parseFloat(prompt('Unit Price (₹):', '25000')) || 0;
      const qty = parseInt(prompt('Quantity:', '1')) || 1;
      deal.quoteItems = deal.quoteItems || [];
      deal.quoteItems.push({ name: name.trim(), qty, price });
      deal.value = deal.quoteItems.reduce((s, it) => s + (it.qty * it.price), 0);
      saveState();
      renderObjectRecordView();
      showToast('Added quote line item!', 'success');
    }

    function removeDealQuoteItem(idx) {
      if (!currentRecordContext || currentRecordContext.type !== 'deal') return;
      const deal = getRecordEntity('deal', currentRecordContext.id);
      if (!deal || !deal.quoteItems) return;
      deal.quoteItems.splice(idx, 1);
      deal.value = deal.quoteItems.reduce((s, it) => s + (it.qty * it.price), 0);
      saveState();
      renderObjectRecordView();
    }

    function deleteCurrentObjectRecord() {
      if (!currentRecordContext) return;
      const { type, id } = currentRecordContext;
      if (type === 'deal') deleteDeal(id);
      else if (type === 'contact') deleteLead(id);
      else if (type === 'space') deleteSpace(id);
      else if (type === 'task') deleteTask(id);
      navigateBackFromRecord();
    }

    let draggedDealId = null;
    function handleDragDealStart(e, dealId) {
      draggedDealId = dealId;
      e.currentTarget.classList.add('dragging');
    }
    function handleDropDeal(e, newStage) {
      e.preventDefault();
      e.currentTarget.classList.remove('drag-over');
      if (draggedDealId) {
        updateDealStage(draggedDealId, newStage);
        draggedDealId = null;
      }
    }

    function updateDealStage(dealId, newStage) {
      const deal = appState.deals.find(d => d.id === dealId);
      if (deal && deal.stage !== newStage) {
        const oldStage = deal.stage;
        deal.stage = newStage;
        if (newStage === 'Closed Won') deal.probability = 100;
        if (newStage === 'Closed Lost') deal.probability = 0;
        appendAuditLog('DEAL_STAGE_CHANGED', 'Deal', `Moved "${deal.title}" from ${oldStage} → ${newStage}`);
        if (newStage === 'Proposal Sent') triggerAutomationEvent('DEAL_STAGE_PROPOSAL', deal);
        if (newStage === 'Closed Won') triggerAutomationEvent('DEAL_CLOSED_WON', deal);
        saveState();
        refreshAllUI();
        showToast(`Deal moved to ${newStage}`, 'success');
      }
    }

    function populateDealStageSelect(selectedStage = null) {
      const pipeId = document.getElementById('dealPipelineInput').value;
      const pipe = appState.pipelines.find(p => p.id === pipeId) || appState.pipelines[0];
      const stageSel = document.getElementById('dealStageInput');
      stageSel.innerHTML = pipe.stages.map(st => `<option value="${st}" ${st === selectedStage ? 'selected' : ''}>${st}</option>`).join('');
    }

    function addQuoteLineItemRow(name = '', qty = 1, price = 0) {
      const wrap = document.getElementById('dealQuoteItemsContainer');
      const row = document.createElement('div');
      row.className = 'grid grid-cols-12 gap-2 items-center quote-item-row';
      row.innerHTML = `
        <input type="text" placeholder="Product / Service item" value="${name}" class="col-span-6 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs q-name" />
        <input type="number" min="1" value="${qty}" oninput="recalcDealQuoteTotal()" class="col-span-2 px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-center q-qty" />
        <input type="number" min="0" step="100" value="${price}" oninput="recalcDealQuoteTotal()" class="col-span-3 px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-right q-price" />
        <button type="button" onclick="this.parentElement.remove(); recalcDealQuoteTotal()" class="col-span-1 text-rose-500 hover:text-rose-700 text-xs font-bold cursor-pointer">✕</button>
      `;
      wrap.appendChild(row);
    }

    function recalcDealQuoteTotal() {
      let total = 0;
      document.querySelectorAll('.quote-item-row').forEach(row => {
        const qty = parseFloat(row.querySelector('.q-qty')?.value) || 0;
        const price = parseFloat(row.querySelector('.q-price')?.value) || 0;
        total += qty * price;
      });
      if (total > 0) document.getElementById('dealValueInput').value = total;
    }

    function openDealModal(dealId = null) {
      const pipeSel = document.getElementById('dealPipelineInput');
      pipeSel.innerHTML = appState.pipelines.map(p => `<option value="${p.id}" ${p.id === appState.activePipelineId ? 'selected' : ''}>${p.name}</option>`).join('');
      document.getElementById('editDealId').value = '';
      document.getElementById('dealQuoteItemsContainer').innerHTML = '';
      const existingSchemaBox = document.getElementById('dealModalSchemaPropsBox');
      if (existingSchemaBox) existingSchemaBox.remove();

      if (dealId) {
        const d = appState.deals.find(x => x.id === dealId);
        if (!d) return;
        document.getElementById('dealModalTitle').textContent = 'Edit Deal & Quote Line Items';
        document.getElementById('editDealId').value = d.id;
        pipeSel.value = d.pipelineId || appState.activePipelineId;
        populateDealStageSelect(d.stage);
        document.getElementById('dealTitleInput').value = d.title;
        document.getElementById('dealCompanyInput').value = d.company;
        document.getElementById('dealContactInput').value = d.contact || '';
        document.getElementById('dealProbInput').value = d.probability ?? 60;
        document.getElementById('dealFollowUpInput').value = d.followUpDate || TODAY_STR;
        document.getElementById('dealValueInput').value = d.value;
        (d.quoteItems || []).forEach(it => addQuoteLineItemRow(it.name, it.qty, it.price));
        const schemaHtml = renderSchemaCustomInputsForModal('deal', d.customProperties || {});
        if (schemaHtml) {
          const box = document.createElement('div');
          box.id = 'dealModalSchemaPropsBox';
          box.innerHTML = schemaHtml;
          document.getElementById('dealQuoteItemsContainer').parentElement.insertAdjacentElement('afterend', box);
        }
      } else {
        document.getElementById('dealModalTitle').textContent = 'Create Sales Deal';
        populateDealStageSelect();
        document.getElementById('dealTitleInput').value = '';
        document.getElementById('dealCompanyInput').value = '';
        document.getElementById('dealContactInput').value = '';
        document.getElementById('dealProbInput').value = 60;
        document.getElementById('dealFollowUpInput').value = TODAY_STR;
        document.getElementById('dealValueInput').value = 50000;
        addQuoteLineItemRow('Core CRM License & Implementation', 1, 50000);
        const schemaHtml = renderSchemaCustomInputsForModal('deal', {});
        if (schemaHtml) {
          const box = document.createElement('div');
          box.id = 'dealModalSchemaPropsBox';
          box.innerHTML = schemaHtml;
          document.getElementById('dealQuoteItemsContainer').parentElement.insertAdjacentElement('afterend', box);
        }
      }

      const m = document.getElementById('dealModal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeDealModal() {
      const m = document.getElementById('dealModal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function handleDealFormSubmit(e) {
      e.preventDefault();
      const id = document.getElementById('editDealId').value;
      const pipelineId = document.getElementById('dealPipelineInput').value;
      const title = document.getElementById('dealTitleInput').value.trim();
      const company = document.getElementById('dealCompanyInput').value.trim();
      const contact = document.getElementById('dealContactInput').value.trim();
      const stage = document.getElementById('dealStageInput').value;
      const probability = parseInt(document.getElementById('dealProbInput').value) || 50;
      const followUpDate = document.getElementById('dealFollowUpInput').value;
      const value = parseFloat(document.getElementById('dealValueInput').value) || 0;

      const customProperties = {};
      document.querySelectorAll('#dealModal .schema-prop-input').forEach(inp => {
        const k = inp.getAttribute('data-schema-key');
        if (k) customProperties[k] = inp.type === 'checkbox' ? inp.checked : inp.value;
      });

      const quoteItems = [];
      document.querySelectorAll('.quote-item-row').forEach(row => {
        const name = row.querySelector('.q-name')?.value.trim();
        const qty = parseFloat(row.querySelector('.q-qty')?.value) || 1;
        const price = parseFloat(row.querySelector('.q-price')?.value) || 0;
        if (name) quoteItems.push({ name, qty, price });
      });

      if (id) {
        const idx = appState.deals.findIndex(d => d.id === id);
        if (idx > -1) {
          const mergedProps = { ...(appState.deals[idx].customProperties || {}), ...customProperties };
          appState.deals[idx] = { ...appState.deals[idx], pipelineId, title, company, contact, stage, probability, followUpDate, value, quoteItems, customProperties: mergedProps };
          appendAuditLog('DEAL_UPDATED', 'Deal', `Updated deal "${title}" (${formatINR(value)})`);
        }
      } else {
        const newDeal = { id: 'dl_' + Date.now(), pipelineId, title, company, contact, stage, probability, followUpDate, value, quoteItems, customProperties };
        appState.deals.unshift(newDeal);
        appendAuditLog('DEAL_CREATED', 'Deal', `Created deal "${title}" (${formatINR(value)})`);
        if (stage === 'Proposal Sent') triggerAutomationEvent('DEAL_STAGE_PROPOSAL', newDeal);
      }

      saveState();
      closeDealModal();
      refreshAllUI();
      if (appState.auth?.token) {
        executeWorkspaceMongoPut(`Saved deal "${title}" with custom properties to MongoDB`);
      }
      showToast(`Saved deal "${title}"!`, 'success');
    }

    function deleteDeal(id) {
      appState.deals = appState.deals.filter(d => d.id !== id);
      appendAuditLog('DEAL_DELETED', 'Deal', `Deleted deal ID ${id}`);
      saveState();
      refreshAllUI();
      if (appState.auth?.token) {
        executeWorkspaceMongoPut(`Deleted deal ${id} from MongoDB`);
      }
      showToast('Deal deleted.', 'info');
    }

    // -------------------- VIEW 1C: LEAD & CONTACT MANAGEMENT --------------------
    function renderLeadsView() {
      const q = (document.getElementById('leadSearchInput')?.value || '').toLowerCase();
      const scoreF = document.getElementById('leadScoreFilter')?.value || 'ALL';
      const srcF = document.getElementById('leadSourceFilter')?.value || 'ALL';

      const filtered = appState.leads.filter(l => {
        const matchQ = !q || l.name.toLowerCase().includes(q) || (l.company || '').toLowerCase().includes(q) || (l.email || '').toLowerCase().includes(q) || (l.phone || '').toLowerCase().includes(q);
        const sc = Number(l.score || 0);
        const matchSc = scoreF === 'ALL' || (scoreF === 'HOT' && sc >= 80) || (scoreF === 'WARM' && sc >= 50 && sc < 80) || (scoreF === 'COLD' && sc < 50);
        const matchSrc = srcF === 'ALL' || l.source === srcF;
        return matchQ && matchSc && matchSrc;
      });

      const tbody = document.getElementById('leadsTableBody');
      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="py-10 text-center text-xs text-slate-400">No leads or contacts found. Add a lead or import a CSV file!</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map(l => {
        const sc = Number(l.score || 50);
        const scoreBadge = sc >= 80
          ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">🔥 ${sc} / 100 Hot</span>`
          : (sc >= 50
            ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300">⚡ ${sc} / 100 Warm</span>`
            : `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">❄️ ${sc} / 100 Cold</span>`);

        const customEntries = Object.entries(l.customFields || {});
        return `
          <tr onclick="openObjectRecordView('contact', '${l.id}')" class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition cursor-pointer">
            <td class="py-3.5 px-4">
              <p class="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">${l.name}</p>
              <p class="text-[11px] text-slate-400">${l.email || 'No email'} • ${l.phone || ''}</p>
            </td>
            <td class="py-3.5 px-4">
              <p class="font-semibold text-xs text-slate-800 dark:text-slate-200">${l.company}</p>
              <p class="text-[11px] text-slate-400">${l.title || 'Decision Maker'}</p>
            </td>
            <td class="py-3.5 px-4 whitespace-nowrap">${scoreBadge}</td>
            <td class="py-3.5 px-4">
              <span class="inline-block px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300 text-[10px] font-bold mb-1">${l.source || 'Web Form'}</span>
              <div class="flex flex-wrap gap-1">
                ${customEntries.map(([k, v]) => `<span class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-600 dark:text-slate-300">${k}: <strong>${v}</strong></span>`).join('')}
              </div>
            </td>
            <td class="py-3.5 px-4 whitespace-nowrap" onclick="event.stopPropagation()">
              <div class="inline-flex items-center gap-1.5">
                <button onclick="quickOmnichannelLog('lead_${l.id}', '${l.name}', 'WhatsApp', '${l.phone}')" class="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1" title="WhatsApp Business">${getIcon('message-circle', 'w-3 h-3')} WA</button>
                <button onclick="quickOmnichannelLog('lead_${l.id}', '${l.name}', 'Call', '${l.phone}')" class="px-2 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1" title="Click-to-Call">${getIcon('phone', 'w-3 h-3')} Call</button>
                <button onclick="quickOmnichannelLog('lead_${l.id}', '${l.name}', 'Email', '${l.email}')" class="px-2 py-1 rounded-lg bg-violet-50 hover:bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300 text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1" title="Email Sync">${getIcon('mail', 'w-3 h-3')} Email</button>
              </div>
            </td>
            <td class="py-3.5 px-4 text-right whitespace-nowrap" onclick="event.stopPropagation()">
              <div class="inline-flex items-center gap-1">
                <button onclick="openObjectRecordView('contact', '${l.id}')" class="px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-[11px] font-semibold cursor-pointer">Open Record</button>
                <button onclick="deleteLead('${l.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 cursor-pointer">${getIcon('trash', 'w-3.5 h-3.5')}</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }

    function addCustomFieldRow(key = '', val = '') {
      const container = document.getElementById('leadCustomFieldsContainer');
      const row = document.createElement('div');
      row.className = 'grid grid-cols-11 gap-2 items-center custom-field-row';
      row.innerHTML = `
        <input type="text" placeholder="Field (e.g. GSTIN)" value="${key}" class="col-span-5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs cf-key" />
        <input type="text" placeholder="Value" value="${val}" class="col-span-5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs cf-val" />
        <button type="button" onclick="this.parentElement.remove()" class="col-span-1 text-rose-500 text-xs font-bold cursor-pointer">✕</button>
      `;
      container.appendChild(row);
    }

    function openLeadModal(leadId = null) {
      document.getElementById('editLeadId').value = '';
      document.getElementById('leadCustomFieldsContainer').innerHTML = '';
      const existingSchemaBox = document.getElementById('leadModalSchemaPropsBox');
      if (existingSchemaBox) existingSchemaBox.remove();

      if (leadId) {
        const l = appState.leads.find(x => x.id === leadId);
        if (!l) return;
        document.getElementById('leadModalTitle').textContent = 'Edit Lead / Contact';
        document.getElementById('editLeadId').value = l.id;
        document.getElementById('leadNameInput').value = l.name;
        document.getElementById('leadCompanyInput').value = l.company;
        document.getElementById('leadEmailInput').value = l.email || '';
        document.getElementById('leadPhoneInput').value = l.phone || '';
        document.getElementById('leadTitleInput').value = l.title || '';
        document.getElementById('leadSourceInput').value = l.source || 'Web Form';
        document.getElementById('leadScoreInput').value = l.score ?? 75;
        Object.entries(l.customFields || {}).forEach(([k, v]) => addCustomFieldRow(k, v));
        const schemaHtml = renderSchemaCustomInputsForModal('contact', l.customProperties || l.customFields || {});
        if (schemaHtml) {
          const box = document.createElement('div');
          box.id = 'leadModalSchemaPropsBox';
          box.innerHTML = schemaHtml;
          document.getElementById('leadCustomFieldsContainer').parentElement.insertAdjacentElement('beforebegin', box);
        }
      } else {
        document.getElementById('leadModalTitle').textContent = 'Add Lead / Contact';
        document.getElementById('leadNameInput').value = '';
        document.getElementById('leadCompanyInput').value = '';
        document.getElementById('leadEmailInput').value = '';
        document.getElementById('leadPhoneInput').value = '';
        document.getElementById('leadTitleInput').value = '';
        document.getElementById('leadScoreInput').value = 75;
        addCustomFieldRow('GSTIN', '');
        const schemaHtml = renderSchemaCustomInputsForModal('contact', {});
        if (schemaHtml) {
          const box = document.createElement('div');
          box.id = 'leadModalSchemaPropsBox';
          box.innerHTML = schemaHtml;
          document.getElementById('leadCustomFieldsContainer').parentElement.insertAdjacentElement('beforebegin', box);
        }
      }

      const m = document.getElementById('leadModal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeLeadModal() {
      const m = document.getElementById('leadModal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function handleLeadFormSubmit(e) {
      e.preventDefault();
      const id = document.getElementById('editLeadId').value;
      const name = document.getElementById('leadNameInput').value.trim();
      const company = document.getElementById('leadCompanyInput').value.trim();
      const email = document.getElementById('leadEmailInput').value.trim().toLowerCase();
      const phone = document.getElementById('leadPhoneInput').value.trim();
      const title = document.getElementById('leadTitleInput').value.trim();
      const source = document.getElementById('leadSourceInput').value;
      const score = parseInt(document.getElementById('leadScoreInput').value) || 75;

      const customFields = {};
      document.querySelectorAll('#leadModal .schema-prop-input').forEach(inp => {
        const k = inp.getAttribute('data-schema-key');
        if (k) customFields[k] = inp.type === 'checkbox' ? inp.checked : inp.value;
      });
      document.querySelectorAll('.custom-field-row').forEach(row => {
        const k = row.querySelector('.cf-key')?.value.trim();
        const v = row.querySelector('.cf-val')?.value.trim();
        if (k) customFields[k] = v || '';
      });

      if (!id && (email || phone)) {
        const dup = appState.leads.find(l => (email && l.email === email) || (phone && l.phone === phone));
        if (dup) {
          dup.name = name || dup.name;
          dup.company = company || dup.company;
          dup.customFields = { ...(dup.customFields || {}), ...customFields };
          dup.customProperties = { ...(dup.customProperties || {}), ...customFields };
          appendAuditLog('LEAD_MERGED', 'Lead', `Auto-merged duplicate lead "${name}" (${email || phone})`);
          saveState();
          closeLeadModal();
          refreshAllUI();
          if (appState.auth?.token) {
            executeWorkspaceMongoPut(`Merged duplicate contact "${name}" in MongoDB`);
          }
          showToast(`Duplicate detected & merged into existing record for ${dup.name}!`, 'info');
          return;
        }
      }

      if (id) {
        const idx = appState.leads.findIndex(l => l.id === id);
        if (idx > -1) {
          const merged = { ...(appState.leads[idx].customProperties || {}), ...customFields };
          appState.leads[idx] = { ...appState.leads[idx], name, company, email, phone, title, source, score, customFields: merged, customProperties: merged };
          appendAuditLog('LEAD_UPDATED', 'Lead', `Updated contact "${name}"`);
        }
      } else {
        const newLead = {
          id: 'ld_' + Date.now(),
          name,
          company,
          email,
          phone,
          title,
          source,
          score,
          customFields,
          customProperties: customFields,
          timelineKey: ''
        };
        newLead.timelineKey = `lead_${newLead.id}`;
        appState.leads.unshift(newLead);
        appendAuditLog('LEAD_CREATED', 'Lead', `Captured lead "${name}" (${company})`);
        triggerAutomationEvent('LEAD_CREATED', newLead);
      }

      saveState();
      closeLeadModal();
      refreshAllUI();
      if (appState.auth?.token) {
        executeWorkspaceMongoPut(`Saved contact "${name}" to MongoDB`);
      }
      showToast(`Saved lead "${name}"!`, 'success');
    }

    function deleteLead(id) {
      appState.leads = appState.leads.filter(l => l.id !== id);
      appendAuditLog('LEAD_DELETED', 'Lead', `Deleted lead ID ${id}`);
      saveState();
      refreshAllUI();
      if (appState.auth?.token) {
        executeWorkspaceMongoPut(`Deleted contact ${id} from MongoDB`);
      }
      showToast('Lead deleted.', 'info');
    }

    function runDuplicateDetectionMerge() {
      const seen = new Map();
      const deduped = [];
      let mergedCount = 0;

      appState.leads.forEach(l => {
        const key = (l.email || l.phone || l.name).toLowerCase().trim();
        if (seen.has(key)) {
          const existing = seen.get(key);
          existing.customFields = { ...(existing.customFields || {}), ...(l.customFields || {}) };
          existing.customProperties = { ...(existing.customProperties || {}), ...(l.customProperties || {}) };
          existing.score = Math.max(Number(existing.score || 0), Number(l.score || 0));
          mergedCount++;
        } else {
          seen.set(key, l);
          deduped.push(l);
        }
      });

      appState.leads = deduped;
      appendAuditLog('DEDUPLICATE_LEADS', 'Lead', `Merged ${mergedCount} duplicate contact(s)`);
      saveState();
      refreshAllUI();
      showToast(mergedCount > 0 ? `Merged ${mergedCount} duplicate lead(s)!` : 'No duplicate leads found!', 'success');
    }

    function handleLeadCSVImport(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        const lines = e.target.result.split(/\r?\n/).filter(Boolean);
        let imported = 0;
        lines.slice(1).forEach((line, idx) => {
          const [name, company, email, phone, source] = line.split(',').map(s => (s || '').trim());
          if (name) {
            appState.leads.unshift({
              id: 'ld_csv_' + Date.now() + '_' + idx,
              name,
              company: company || 'Imported Account',
              email: (email || '').toLowerCase(),
              phone: phone || '',
              title: 'Lead',
              source: source || 'CSV Import',
              score: 65,
              customFields: {},
              customProperties: {}
            });
            imported++;
          }
        });
        appendAuditLog('CSV_IMPORT', 'Lead', `Bulk imported ${imported} lead(s) from CSV`);
        saveState();
        refreshAllUI();
        showToast(`Imported ${imported} leads from CSV!`, 'success');
      };
      reader.readAsText(file);
      event.target.value = '';
    }

    function exportLeadsCSV() {
      const header = 'Name,Company,Email,Phone,Source,Score\n';
      const rows = appState.leads.map(l => `"${l.name}","${l.company}","${l.email || ''}","${l.phone || ''}","${l.source || ''}",${l.score || 50}`).join('\n');
      const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nexusflow-leads-${TODAY_STR}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Exported leads CSV!', 'success');
    }

    function quickOmnichannelLog(recordKey, label, channel, targetInfo) {
      appState.timelines[recordKey] = appState.timelines[recordKey] || [];
      appState.timelines[recordKey].unshift({
        id: 'tl_' + Date.now(),
        channel,
        note: `Initiated ${channel} outreach to ${label} (${targetInfo || 'No contact info'})`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + TODAY_STR
      });
      appendAuditLog(`OMNICHANNEL_${channel.toUpperCase()}`, 'Timeline', `Logged ${channel} with ${label}`);
      saveState();
      showToast(`Logged ${channel} interaction for ${label}!`, 'success');
    }

    // -------------------- VIEW 1D: HUBSPOT-STYLE WORKFLOWS ENGINE & VISUAL BUILDER --------------------
    let draftWorkflow = null;

    function normalizeWorkflowObject(w) {
      return {
        id: w.id || 'wf_' + Date.now(),
        name: w.name || 'Untitled Workflow',
        objectType: w.objectType || (String(w.trigger || '').includes('LEAD') ? 'Contact' : 'Deal'),
        trigger: w.trigger || 'DEAL_STAGE_PROPOSAL',
        triggerLabel: w.triggerLabel || w.trigger || 'Data values: Deal stage changed',
        triggerDesc: w.triggerDesc || 'Enrolls records automatically when trigger condition is met',
        triggerCondition: w.triggerCondition || '',
        reEnroll: Boolean(w.reEnroll),
        active: w.active !== false,
        runs: Number(w.runs || 0),
        steps: Array.isArray(w.steps) && w.steps.length > 0
          ? w.steps
          : [
              {
                id: 'st_' + (w.id || Date.now()),
                type: w.action || 'CREATE_FOLLOWUP_TASK',
                title: w.action === 'CREATE_ONBOARDING_SPACE' ? 'Provision Client Delivery Space' : 'Create High-Priority Follow-Up Task',
                config: w.action === 'CREATE_ONBOARDING_SPACE' ? 'Auto-create Jira space from company name' : 'Due in 1 day • High priority',
                code: ''
              }
            ]
      };
    }

    function renderAutomationsAndAIView() {
      const navBadge = document.getElementById('navWorkflowCount');
      if (navBadge) navBadge.textContent = (appState.workflows || []).length;

      const objFilter = document.getElementById('workflowObjectFilter')?.value || 'ALL';
      const normalized = (appState.workflows || []).map(normalizeWorkflowObject).filter(w => objFilter === 'ALL' || w.objectType === objFilter);

      const tbody = document.getElementById('workflowsTableBody');
      if (!tbody) return;

      if (normalized.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="py-12 text-center text-xs text-slate-400">No workflows found. Click <strong>"Create workflow"</strong> to build a HubSpot-style multi-step workflow with triggers, delays &amp; custom code!</td></tr>`;
        return;
      }

      tbody.innerHTML = normalized.map(w => `
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
          <td class="py-3.5 px-4">
            <button type="button" onclick="openHubSpotWorkflowBuilder('${w.id}')" class="text-left group cursor-pointer">
              <p class="font-bold text-slate-900 dark:text-white group-hover:text-teal-600 transition text-xs sm:text-sm">${w.name}</p>
              <span class="inline-block mt-1 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-600 dark:text-slate-300">${w.objectType}-based</span>
            </button>
          </td>
          <td class="py-3.5 px-4">
            <p class="text-xs font-semibold text-slate-800 dark:text-slate-200">${w.triggerLabel}</p>
            <p class="text-[11px] text-slate-400 font-mono">${w.trigger}</p>
          </td>
          <td class="py-3.5 px-4">
            <div class="flex flex-wrap gap-1">
              ${w.steps.map(st => `<span class="px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-[10px] font-semibold">${st.title}</span>`).join('')}
            </div>
          </td>
          <td class="py-3.5 px-4 text-xs font-bold text-slate-700 dark:text-slate-200">${w.runs} records</td>
          <td class="py-3.5 px-4">
            <label class="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
              <input type="checkbox" ${w.active ? 'checked' : ''} onchange="toggleWorkflowRule('${w.id}', this.checked)" class="w-4 h-4 accent-emerald-600" />
              <span class="${w.active ? 'text-emerald-600' : 'text-slate-400'}">${w.active ? 'On' : 'Off'}</span>
            </label>
          </td>
          <td class="py-3.5 px-4 text-right whitespace-nowrap">
            <div class="inline-flex items-center gap-1.5">
              <button type="button" onclick="manualRunWorkflowOnCRMRecord('${w.id}')" class="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold cursor-pointer" title="Enroll latest matching CRM record now">▶ Run Now</button>
              <button type="button" onclick="openHubSpotWorkflowBuilder('${w.id}')" class="px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-[11px] font-semibold cursor-pointer">Edit Flow</button>
              <button type="button" onclick="deleteWorkflowById('${w.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 cursor-pointer" title="Delete Workflow">${getIcon('trash', 'w-3.5 h-3.5')}</button>
            </div>
          </td>
        </tr>
      `).join('');
    }

    function openHubSpotWorkflowBuilder(workflowId = null) {
      if (workflowId) {
        const existing = (appState.workflows || []).find(w => w.id === workflowId);
        draftWorkflow = existing ? JSON.parse(JSON.stringify(normalizeWorkflowObject(existing))) : null;
      }
      if (!draftWorkflow || !workflowId) {
        draftWorkflow = {
          id: 'wf_' + Date.now(),
          name: 'New Deal & Contact Workflow',
          objectType: 'Deal',
          trigger: 'DEAL_STAGE_PROPOSAL',
          triggerLabel: 'Configuring...',
          triggerDesc: 'Choose a trigger from the left panel to enroll records',
          triggerCondition: '',
          reEnroll: false,
          active: true,
          runs: 0,
          steps: []
        };
      }

      document.getElementById('workflowsDirectoryPane').classList.add('hidden');
      document.getElementById('hubspotWorkflowEditorPane').classList.remove('hidden');
      setHsDrawerMode('triggers');
      renderHubSpotWorkflowCanvas();
    }

    function closeHubSpotWorkflowBuilder() {
      draftWorkflow = null;
      document.getElementById('hubspotWorkflowEditorPane').classList.add('hidden');
      document.getElementById('workflowsDirectoryPane').classList.remove('hidden');
      renderAutomationsAndAIView();
    }

    function setHsDrawerMode(mode) {
      const trigPanel = document.getElementById('hsTriggersDrawerPanel');
      const actPanel = document.getElementById('hsActionsDrawerPanel');
      const btnT = document.getElementById('btnHsDrawerTriggers');
      const btnA = document.getElementById('btnHsDrawerActions');
      const title = document.getElementById('hsDrawerTitle');

      if (mode === 'triggers') {
        title.textContent = 'Triggers';
        trigPanel.classList.remove('hidden');
        actPanel.classList.add('hidden');
        btnT.className = 'px-2.5 py-1 rounded-md font-bold bg-white dark:bg-slate-900 text-teal-600 shadow-2xs cursor-pointer';
        btnA.className = 'px-2.5 py-1 rounded-md font-semibold text-slate-500 cursor-pointer';
      } else {
        title.textContent = 'Choose an action';
        actPanel.classList.remove('hidden');
        trigPanel.classList.add('hidden');
        btnA.className = 'px-2.5 py-1 rounded-md font-bold bg-white dark:bg-slate-900 text-teal-600 shadow-2xs cursor-pointer';
        btnT.className = 'px-2.5 py-1 rounded-md font-semibold text-slate-500 cursor-pointer';
      }
    }

    function filterHsTriggers() {
      const q = (document.getElementById('hsTriggerSearchInput')?.value || '').toLowerCase();
      document.querySelectorAll('#hsTriggerCategoriesList [data-trig-cat]').forEach(btn => {
        const hay = (btn.getAttribute('data-trig-cat') + ' ' + btn.textContent).toLowerCase();
        btn.classList.toggle('hidden', q && !hay.includes(q));
      });
    }

    function selectHsTrigger(code, label, desc) {
      if (!draftWorkflow) return;
      draftWorkflow.trigger = code;
      draftWorkflow.triggerLabel = label;
      draftWorkflow.triggerDesc = desc;
      renderHubSpotWorkflowCanvas();
      showToast(`Trigger set: ${label}`, 'info');
    }

    function updateDraftWorkflowMeta(key, val) {
      if (!draftWorkflow) return;
      draftWorkflow[key] = val;
      if (key === 'active') {
        document.getElementById('hsWfStatusLabel').textContent = val ? 'Workflow is ON' : 'Workflow is OFF';
      }
      if (key === 'reEnroll') {
        document.getElementById('hsWfReEnrollLabel').textContent = val ? 'Re-enroll on' : 'Re-enroll off';
      }
    }

    function addHsWorkflowStep(type, title, defaultConfig) {
      if (!draftWorkflow) return;
      const defaultJs = `// Custom Node.js / JS Action for enrolled record\nexports.main = async (event, callback) => {\n  const { objectId, properties } = event.inputFields;\n  // Example: compute priority score or format webhook\n  callback({ outputFields: { processed: true, timestamp: new Date().toISOString() } });\n};`;
      draftWorkflow.steps.push({
        id: 'st_' + Date.now() + '_' + Math.floor(Math.random() * 100),
        type,
        title,
        config: defaultConfig,
        code: type === 'CUSTOM_CODE' ? defaultJs : ''
      });
      renderHubSpotWorkflowCanvas();
      showToast(`Added "${title}" step`, 'success');
    }

    function updateHsWorkflowStep(stepId, field, value) {
      if (!draftWorkflow) return;
      const st = draftWorkflow.steps.find(s => s.id === stepId);
      if (st) st[field] = value;
    }

    function removeHsWorkflowStep(stepId) {
      if (!draftWorkflow) return;
      draftWorkflow.steps = draftWorkflow.steps.filter(s => s.id !== stepId);
      renderHubSpotWorkflowCanvas();
    }

    function renderHubSpotWorkflowCanvas() {
      if (!draftWorkflow) return;
      document.getElementById('hsWfNameInput').value = draftWorkflow.name;
      document.getElementById('hsWfObjectSelect').value = draftWorkflow.objectType;
      document.getElementById('hsWfActiveToggle').checked = Boolean(draftWorkflow.active);
      document.getElementById('hsWfStatusLabel').textContent = draftWorkflow.active ? 'Workflow is ON' : 'Workflow is OFF';
      document.getElementById('hsWfReEnrollToggle').checked = Boolean(draftWorkflow.reEnroll);
      document.getElementById('hsWfReEnrollLabel').textContent = draftWorkflow.reEnroll ? 'Re-enroll on' : 'Re-enroll off';
      document.getElementById('hsTriggerConditionInput').value = draftWorkflow.triggerCondition || '';

      document.getElementById('hsCanvasTriggerCodeBadge').textContent = draftWorkflow.trigger;
      document.getElementById('hsCanvasTriggerTitle').textContent = draftWorkflow.triggerLabel;
      document.getElementById('hsCanvasTriggerDesc').textContent = draftWorkflow.triggerDesc;

      const stepsContainer = document.getElementById('hsCanvasStepsContainer');
      stepsContainer.innerHTML = draftWorkflow.steps.map((st, idx) => {
        const badgeColor = st.type === 'DELAY'
          ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
          : (st.type === 'CUSTOM_CODE'
            ? 'bg-slate-900 text-teal-300'
            : (st.type === 'IF_THEN_BRANCH' ? 'bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300' : 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300'));

        return `
          <div class="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-300 dark:border-slate-700 shadow-xs p-4 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded-md text-[10px] font-bold ${badgeColor}">Step ${idx + 1} • ${st.type}</span>
                <span class="text-xs font-bold text-slate-900 dark:text-white">${st.title}</span>
              </div>
              <button type="button" onclick="removeHsWorkflowStep('${st.id}')" class="text-slate-400 hover:text-rose-500 text-xs font-bold cursor-pointer">✕</button>
            </div>
            <input type="text" value="${st.config || ''}" onchange="updateHsWorkflowStep('${st.id}', 'config', this.value)" placeholder="Configure parameters (e.g. Delay 2 days, URL, property=value)..." class="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs" />
            ${st.type === 'CUSTOM_CODE' ? `
              <textarea rows="5" onchange="updateHsWorkflowStep('${st.id}', 'code', this.value)" class="w-full p-3 rounded-xl bg-slate-950 text-teal-300 font-mono text-[11px] border border-slate-700 focus:outline-none">${st.code || ''}</textarea>
            ` : ''}
            ${st.type === 'IF_THEN_BRANCH' ? `
              <div class="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                <div class="p-2 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-semibold text-center">Branch 1: Criteria Met (YES)</div>
                <div class="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 font-semibold text-center">None Met (NO)</div>
              </div>
            ` : ''}
          </div>
          <div class="flex flex-col items-center">
            <div class="w-0.5 h-4 bg-slate-300 dark:bg-slate-700"></div>
            <button type="button" onclick="setHsDrawerMode('actions')" title="Insert step below" class="w-6 h-6 rounded-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:border-teal-500 text-slate-500 flex items-center justify-center cursor-pointer">
              <span data-icon="plus" data-icon-class="w-3 h-3"></span>
            </button>
            <div class="w-0.5 h-4 bg-slate-300 dark:bg-slate-700"></div>
          </div>
        `;
      }).join('');
    }

    function saveDraftWorkflowToDB() {
      if (!draftWorkflow) return;
      draftWorkflow.name = document.getElementById('hsWfNameInput').value.trim() || 'Untitled Workflow';
      draftWorkflow.objectType = document.getElementById('hsWfObjectSelect').value;
      draftWorkflow.active = document.getElementById('hsWfActiveToggle').checked;
      draftWorkflow.reEnroll = document.getElementById('hsWfReEnrollToggle').checked;
      draftWorkflow.triggerCondition = document.getElementById('hsTriggerConditionInput').value.trim();
      draftWorkflow.action = draftWorkflow.steps[0]?.type || 'CREATE_FOLLOWUP_TASK';

      const idx = (appState.workflows || []).findIndex(w => w.id === draftWorkflow.id);
      if (idx > -1) {
        appState.workflows[idx] = { ...draftWorkflow };
      } else {
        appState.workflows.unshift({ ...draftWorkflow });
      }

      appendAuditLog('WORKFLOW_SAVED', 'Workflow', `Saved visual workflow "${draftWorkflow.name}" (${draftWorkflow.steps.length} steps)`);
      saveState();
      if (appState.auth?.token) {
        executeWorkspaceMongoPut(`Saved workflow "${draftWorkflow.name}" to MongoDB`);
      }
      showToast(`Workflow "${draftWorkflow.name}" saved to MongoDB!`, 'success');
      closeHubSpotWorkflowBuilder();
    }

    function testRunDraftWorkflow() {
      if (!draftWorkflow) return;
      draftWorkflow.runs = (draftWorkflow.runs || 0) + 1;
      const sampleTarget = draftWorkflow.objectType === 'Contact'
        ? (appState.leads[0] || { name: 'Sample Contact' })
        : (appState.deals[0] || { title: 'Sample Deal', company: 'Sample Corp' });
      triggerAutomationEvent(draftWorkflow.trigger, sampleTarget);
      showToast(`Test run executed for "${draftWorkflow.name}" (${draftWorkflow.steps.length} step(s))!`, 'success');
    }

    function deleteWorkflowById(id) {
      appState.workflows = (appState.workflows || []).filter(w => w.id !== id);
      appendAuditLog('WORKFLOW_DELETED', 'Workflow', `Deleted workflow ${id}`);
      saveState();
      renderAutomationsAndAIView();
      showToast('Workflow deleted.', 'info');
    }

    function toggleWorkflowRule(id, val) {
      const wf = appState.workflows.find(w => w.id === id);
      if (wf) {
        wf.active = val;
        appendAuditLog('WORKFLOW_TOGGLED', 'Workflow', `Set "${wf.name}" to ${val ? 'Active' : 'Paused'}`);
        saveState();
        renderAutomationsAndAIView();
      }
    }

    function openWorkflowModal() {
      const m = document.getElementById('workflowModal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeWorkflowModal() {
      const m = document.getElementById('workflowModal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function handleWorkflowSubmit(e) {
      e.preventDefault();
      const name = document.getElementById('wfNameInput').value.trim();
      const trigger = document.getElementById('wfTriggerInput').value;
      const action = document.getElementById('wfActionInput').value;
      appState.workflows.unshift({ id: 'wf_' + Date.now(), name, trigger, action, active: true, runs: 0 });
      appendAuditLog('WORKFLOW_CREATED', 'Workflow', `Created rule "${name}"`);
      saveState();
      closeWorkflowModal();
      renderAutomationsAndAIView();
      showToast(`Activated workflow "${name}"!`, 'success');
    }

    function recomputeAllAIScores() {
      appState.leads.forEach(l => {
        const touch = (appState.timelines[`lead_${l.id}`] || []).length;
        const cfBonus = Object.keys(l.customFields || {}).length * 4;
        l.score = Math.min(99, Math.max(35, (l.score || 60) + touch * 5 + cfBonus));
      });
      appendAuditLog('AI_SCORING_RUN', 'AI Engine', 'Recalculated AI lead & deal win-probability scores');
      saveState();
      refreshAllUI();
      showToast('AI lead & deal probabilities updated!', 'success');
    }

    // -------------------- VIEW 1E: GOVERNANCE & AUDIT LOGS --------------------
    function renderGovernanceView() {
      document.getElementById('auditLogCountBadge').textContent = `${appState.auditLogs.length} events`;
      const feed = document.getElementById('crmAuditLogFeed');
      feed.innerHTML = appState.auditLogs.length === 0
        ? `<div class="p-8 text-center text-xs text-slate-400">No audit log events recorded yet.</div>`
        : appState.auditLogs.map(log => `
          <div class="px-5 py-3 flex items-center justify-between gap-3 text-xs">
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-teal-600 dark:text-teal-400">${log.entityType}</span>
                <span class="font-semibold text-slate-800 dark:text-slate-100 truncate">${log.details}</span>
              </div>
              <p class="text-[11px] text-slate-400 mt-0.5">Actor: ${log.actor} • Action: ${log.action}</p>
            </div>
            <span class="text-[10px] text-slate-400 whitespace-nowrap shrink-0">${log.timestamp}</span>
          </div>
        `).join('');
    }

    // -------------------- VIEW 2: DEDICATED JIRA SPACE VIEW --------------------
    function renderSpaceDetailView() {
      const sp = getSpaceById(currentActiveSpaceId);
      if (!sp) return;

      const badge = document.getElementById('spaceDetailBadge');
      badge.style.backgroundColor = sp.color;
      badge.innerHTML = getIcon(normalizeSpaceIconName(sp.icon), 'w-6 h-6');

      document.getElementById('spaceDetailName').textContent = sp.name;
      document.getElementById('spaceDetailKey').textContent = sp.code;
      document.getElementById('spaceDetailDesc').textContent = sp.desc || `Manage all tasks, sprints, and progress inside ${sp.name}.`;
      document.getElementById('btnAddTaskToSpaceLabel').textContent = `Add Task to ${sp.name}`;

      const spaceTasks = appState.tasks.filter(t => t.spaceId === sp.id);
      const doneTasks = spaceTasks.filter(t => t.status === 'Done');
      const pct = spaceTasks.length > 0 ? Math.round((doneTasks.length / spaceTasks.length) * 100) : 0;
      const loggedHrs = getSpaceLoggedHours(sp.id);

      document.getElementById('spaceStatTotal').textContent = spaceTasks.length;
      document.getElementById('spaceStatDone').textContent = doneTasks.length;
      document.getElementById('spaceStatHours').textContent = `${loggedHrs.toFixed(1)}h`;
      document.getElementById('spaceStatPct').textContent = `${pct}%`;
      const bar = document.getElementById('spaceStatBar');
      bar.style.width = `${pct}%`;
      bar.style.backgroundColor = sp.color;

      const q = (document.getElementById('spaceSearchInput')?.value || '').toLowerCase();
      const prio = document.getElementById('spacePriorityFilter')?.value || 'ALL';
      const filtered = spaceTasks.filter(t => {
        const matchQ = !q || t.title.toLowerCase().includes(q) || t.key.toLowerCase().includes(q);
        const matchP = prio === 'ALL' || t.priority === prio;
        return matchQ && matchP;
      });

      const mode = appState.taskViewMode;
      const btnBoard = document.getElementById('btnSpaceModeBoard');
      const btnList = document.getElementById('btnSpaceModeList');
      const boardEl = document.getElementById('spaceBoardContainer');
      const listEl = document.getElementById('spaceListContainer');

      if (mode === 'board') {
        btnBoard.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-2xs flex items-center gap-1.5 cursor-pointer';
        btnList.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 cursor-pointer';
        boardEl.classList.remove('hidden');
        listEl.classList.add('hidden');
        renderKanbanIntoElement(boardEl, filtered, sp.id);
      } else {
        btnList.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-2xs flex items-center gap-1.5 cursor-pointer';
        btnBoard.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 cursor-pointer';
        listEl.classList.remove('hidden');
        boardEl.classList.add('hidden');

        const tbody = document.getElementById('spaceTableBody');
        if (filtered.length === 0) {
          tbody.innerHTML = `<tr><td colspan="7" class="py-10 text-center text-xs text-slate-400">No tasks in "${sp.name}" yet. Click "+ Add Task to ${sp.name}" to create one!</td></tr>`;
        } else {
          tbody.innerHTML = filtered.map(t => {
            const logged = getTaskLoggedHours(t.id);
            const rem = getReminderStatus(t);
            return `
              <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                <td class="py-3.5 px-4 whitespace-nowrap">
                  <div class="flex items-center gap-2">${getTypeIcon(t.type)} <span class="font-bold text-xs">${t.key}</span></div>
                </td>
                <td class="py-3.5 px-4">
                  <p class="font-semibold text-slate-900 dark:text-white ${t.status === 'Done' ? 'line-through opacity-60' : ''}">${t.title}</p>
                </td>
                <td class="py-3.5 px-4 whitespace-nowrap">${getPriorityBadge(t.priority)}</td>
                <td class="py-3.5 px-4 whitespace-nowrap">
                  <select onchange="updateTaskStatus('${t.id}', this.value)" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    ${['Backlog', 'To Do', 'In Progress', 'In Review', 'Done'].map(s => `<option value="${s}" ${t.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                  </select>
                </td>
                <td class="py-3.5 px-4 whitespace-nowrap">
                  <div class="text-xs">${t.dueDate}</div>
                  ${rem ? `<span class="inline-block mt-1 px-1.5 py-0.5 rounded text-[10px] font-bold border ${rem.color}">${rem.label}</span>` : ''}
                </td>
                <td class="py-3.5 px-4 text-right whitespace-nowrap text-xs">
                  <span class="font-bold text-teal-600 dark:text-teal-400">${logged.toFixed(1)}h</span> / ${t.estHours}h
                </td>
                <td class="py-3.5 px-4 text-right whitespace-nowrap">
                  <div class="inline-flex items-center gap-1">
                    <button onclick="quickStartTimerForTask('${t.spaceId}', '${t.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-teal-600 cursor-pointer" title="Start Timer">${getIcon('play', 'w-3.5 h-3.5')}</button>
                    <button onclick="openObjectRecordView('task', '${t.id}')" class="px-2 py-1 rounded-lg bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-[11px] font-semibold cursor-pointer" title="Open 3-Column Task Record">Record</button>
                    <button onclick="openTaskModal('${t.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 cursor-pointer" title="Edit">${getIcon('edit', 'w-3.5 h-3.5')}</button>
                    <button onclick="deleteTask('${t.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 cursor-pointer" title="Delete">${getIcon('trash', 'w-3.5 h-3.5')}</button>
                  </div>
                </td>
              </tr>
            `;
          }).join('');
        }
      }
    }

    // -------------------- SPACE MODAL LOGIC --------------------
    function openSpaceModal(spaceId = null) {
      const modal = document.getElementById('spaceModal');
      document.getElementById('spaceForm').reset();
      document.getElementById('editSpaceId').value = '';
      selectSpaceColor('#0d9488');
      selectSpaceIcon('folder');

      if (spaceId) {
        const sp = getSpaceById(spaceId);
        if (!sp) return;
        document.getElementById('spaceModalTitle').textContent = 'Edit Project Space';
        document.getElementById('editSpaceId').value = sp.id;
        document.getElementById('spaceNameInput').value = sp.name;
        document.getElementById('spaceKeyInput').value = sp.code;
        document.getElementById('spaceDescInput').value = sp.desc || '';
        selectSpaceColor(sp.color || '#0d9488');
        selectSpaceIcon(normalizeSpaceIconName(sp.icon));
      } else {
        document.getElementById('spaceModalTitle').textContent = 'Create New Project Space';
      }

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      setTimeout(() => document.getElementById('spaceNameInput').focus(), 50);
    }

    function closeSpaceModal() {
      const modal = document.getElementById('spaceModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function autoGenerateSpaceKey() {
      if (document.getElementById('editSpaceId').value) return;
      const name = document.getElementById('spaceNameInput').value.trim();
      if (!name) {
        document.getElementById('spaceKeyInput').value = '';
        return;
      }
      const words = name.split(/\s+/);
      let key = '';
      if (words.length >= 2) {
        key = words.slice(0, 4).map(w => w[0]).join('');
      } else {
        key = name.slice(0, 3);
      }
      document.getElementById('spaceKeyInput').value = key.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    }

    function selectSpaceColor(hex) {
      document.getElementById('spaceColorInput').value = hex;
      document.querySelectorAll('.color-swatch').forEach(btn => {
        if (btn.dataset.color === hex) {
          btn.classList.add('ring-2', 'ring-offset-2', 'ring-slate-400');
        } else {
          btn.classList.remove('ring-2', 'ring-offset-2', 'ring-slate-400');
        }
      });
    }

    function selectSpaceIcon(icon) {
      document.getElementById('spaceIconInput').value = icon;
      document.querySelectorAll('.icon-swatch').forEach(btn => {
        if (btn.dataset.spaceIcon === icon) {
          btn.className = 'icon-swatch w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center shadow-xs cursor-pointer';
        } else {
          btn.className = 'icon-swatch w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center cursor-pointer';
        }
      });
    }

    function handleSpaceFormSubmit(e) {
      e.preventDefault();
      const id = document.getElementById('editSpaceId').value;
      const name = document.getElementById('spaceNameInput').value.trim();
      const code = document.getElementById('spaceKeyInput').value.trim().toUpperCase() || name.slice(0, 3).toUpperCase();
      const color = document.getElementById('spaceColorInput').value;
      const icon = document.getElementById('spaceIconInput').value || 'folder';
      const desc = document.getElementById('spaceDescInput').value.trim();

      if (id) {
        const idx = appState.spaces.findIndex(s => s.id === id);
        if (idx > -1) {
          appState.spaces[idx] = { ...appState.spaces[idx], name, code, color, icon, desc };
          appendAuditLog('SPACE_UPDATED', 'Space', `Updated space "${name}"`);
          saveState();
          closeSpaceModal();
          refreshAllUI();
          if (currentActiveSpaceId === id) openSpaceView(id);
          showToast(`Updated Space "${name}"`, 'success');
        }
      } else {
        const newId = 'sp_' + Date.now();
        appState.spaces.push({ id: newId, name, code, color, icon, desc });
        appendAuditLog('SPACE_CREATED', 'Space', `Created space "${name}" (${code})`);
        saveState();
        closeSpaceModal();
        refreshAllUI();
        openSpaceView(newId);
        showToast(`Created Space "${name}" (${code})!`, 'success');
      }
    }

    function deleteSpace(spaceId) {
      const sp = getSpaceById(spaceId);
      if (!sp) return;
      appState.spaces = appState.spaces.filter(s => s.id !== spaceId);
      appState.tasks = appState.tasks.filter(t => t.spaceId !== spaceId);
      appState.timeLogs = appState.timeLogs.filter(l => l.spaceId !== spaceId);
      currentActiveSpaceId = null;
      appendAuditLog('SPACE_DELETED', 'Space', `Deleted space "${sp.name}"`);
      saveState();
      refreshAllUI();
      switchTab('dashboard');
      showToast(`Deleted Space "${sp.name}".`, 'info');
    }

    // -------------------- VIEW 3: ALL TASKS & SHARED KANBAN RENDERER --------------------
    function setTaskViewMode(mode) {
      appState.taskViewMode = mode;
      saveState();
      if (currentActiveSpaceId) {
        renderSpaceDetailView();
      } else {
        renderTasksView();
      }
    }

    function getFilteredTasks() {
      const q = (document.getElementById('taskSearchInput')?.value || '').toLowerCase();
      const spFilter = document.getElementById('taskProjectFilter')?.value || 'ALL';
      const prio = document.getElementById('taskPriorityFilter')?.value || 'ALL';
      const stat = document.getElementById('taskStatusFilter')?.value || 'ALL';

      return appState.tasks.filter(t => {
        const matchQ = !q || t.title.toLowerCase().includes(q) || t.key.toLowerCase().includes(q) || (t.notes || '').toLowerCase().includes(q);
        const matchP = spFilter === 'ALL' || t.spaceId === spFilter;
        const matchPr = prio === 'ALL' || t.priority === prio;
        const matchS = stat === 'ALL' || t.status === stat;
        return matchQ && matchP && matchPr && matchS;
      });
    }

    function renderTasksView() {
      const mode = appState.taskViewMode;
      const btnList = document.getElementById('btnTaskModeList');
      const btnBoard = document.getElementById('btnTaskModeBoard');
      const listContainer = document.getElementById('taskListViewContainer');
      const boardContainer = document.getElementById('taskBoardViewContainer');

      if (mode === 'list') {
        btnList.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-2xs flex items-center gap-1.5 cursor-pointer';
        btnBoard.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 cursor-pointer';
        listContainer.classList.remove('hidden');
        boardContainer.classList.add('hidden');
        renderTaskListTable();
      } else {
        btnBoard.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-2xs flex items-center gap-1.5 cursor-pointer';
        btnList.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 cursor-pointer';
        listContainer.classList.add('hidden');
        boardContainer.classList.remove('hidden');
        renderKanbanIntoElement(boardContainer, getFilteredTasks(), null);
      }
    }

    function renderTaskListTable() {
      const tasks = getFilteredTasks();
      const tbody = document.getElementById('taskTableBody');

      if (tasks.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="py-10 text-center text-xs text-slate-400">No tasks found. Create a Project Space and add your tasks!</td></tr>`;
        return;
      }

      tbody.innerHTML = tasks.map(t => {
        const sp = getSpaceById(t.spaceId) || { name: 'Space', color: '#64748b' };
        const logged = getTaskLoggedHours(t.id);
        const rem = getReminderStatus(t);

        return `
          <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
            <td class="py-3.5 px-4 whitespace-nowrap">
              <div class="flex items-center gap-2">
                ${getTypeIcon(t.type)}
                <span class="font-bold text-xs text-slate-700 dark:text-slate-200">${t.key}</span>
              </div>
            </td>
            <td class="py-3.5 px-4 whitespace-nowrap">
              <button onclick="openSpaceView('${sp.id}')" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold text-white cursor-pointer hover:opacity-90" style="background-color:${sp.color}">
                ${sp.name}
              </button>
            </td>
            <td class="py-3.5 px-4 max-w-xs">
              <p class="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm ${t.status === 'Done' ? 'line-through opacity-60' : ''}">${t.title}</p>
              ${t.notes ? `<p class="text-[11px] text-slate-400 truncate mt-0.5">${t.notes}</p>` : ''}
            </td>
            <td class="py-3.5 px-4 whitespace-nowrap">${getPriorityBadge(t.priority)}</td>
            <td class="py-3.5 px-4 whitespace-nowrap">
              <select onchange="updateTaskStatus('${t.id}', this.value)" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none">
                ${['Backlog', 'To Do', 'In Progress', 'In Review', 'Done'].map(s => `<option value="${s}" ${t.status === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </td>
            <td class="py-3.5 px-4 whitespace-nowrap">
              <div class="text-xs font-medium text-slate-700 dark:text-slate-300">${t.dueDate}</div>
              ${rem ? `<span class="inline-block mt-1 px-1.5 py-0.5 rounded text-[10px] font-bold border ${rem.color}">${rem.label}</span>` : ''}
            </td>
            <td class="py-3.5 px-4 text-right whitespace-nowrap text-xs">
              <span class="font-bold text-teal-600 dark:text-teal-400">${logged.toFixed(1)}h</span>
              <span class="text-slate-400"> / ${Number(t.estHours || 0).toFixed(1)}h</span>
            </td>
            <td class="py-3.5 px-4 text-right whitespace-nowrap">
              <div class="inline-flex items-center gap-1">
                <button onclick="quickStartTimerForTask('${t.spaceId}', '${t.id}')" title="Start Timer on Task" class="p-1.5 rounded-lg text-slate-400 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-950 cursor-pointer">
                  ${getIcon('play', 'w-3.5 h-3.5')}
                </button>
                <button onclick="openObjectRecordView('task', '${t.id}')" title="Open 3-Column Task Record" class="px-2 py-1 rounded-lg bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-[11px] font-semibold cursor-pointer">
                  Record
                </button>
                <button onclick="openTaskModal('${t.id}')" title="Edit Task" class="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950 cursor-pointer">
                  ${getIcon('edit', 'w-3.5 h-3.5')}
                </button>
                <button onclick="deleteTask('${t.id}')" title="Delete Task" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950 cursor-pointer">
                  ${getIcon('trash', 'w-3.5 h-3.5')}
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }

    function renderKanbanIntoElement(containerEl, tasks, scopedSpaceId = null) {
      const columns = ['Backlog', 'To Do', 'In Progress', 'In Review', 'Done'];
      containerEl.innerHTML = columns.map(status => {
        const colTasks = tasks.filter(t => t.status === status);
        return `
          <div class="kanban-col bg-slate-100/80 dark:bg-slate-900/70 rounded-2xl p-3 border border-slate-200/80 dark:border-slate-800 flex flex-col"
               ondragover="handleDragOver(event)"
               ondragleave="handleDragLeave(event)"
               ondrop="handleDropTask(event, '${status}')">
            <div class="flex items-center justify-between px-1.5 mb-3">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">${status}</span>
              <div class="flex items-center gap-1.5">
                <span class="text-xs font-bold px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 shadow-2xs">${colTasks.length}</span>
                <button onclick="openTaskModal(null, ${scopedSpaceId ? `'${scopedSpaceId}'` : 'null'}, null, '${status}')" class="w-6 h-6 rounded-lg bg-white dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950 text-slate-500 hover:text-teal-600 flex items-center justify-center shadow-2xs cursor-pointer" title="Add task to ${status}">
                  ${getIcon('plus', 'w-3.5 h-3.5')}
                </button>
              </div>
            </div>
            <div class="space-y-2.5 flex-1">
              ${colTasks.map(t => {
                const sp = getSpaceById(t.spaceId) || { color: '#64748b', name: 'Space' };
                const logged = getTaskLoggedHours(t.id);
                const rem = getReminderStatus(t);
                return `
                  <div draggable="true"
                       ondragstart="handleDragStart(event, '${t.id}')"
                       ondragend="handleDragEnd(event)"
                       onclick="openObjectRecordView('task', '${t.id}')"
                       class="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md cursor-pointer transition space-y-2.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded text-white" style="background-color:${sp.color}">${t.key}</span>
                      ${getPriorityBadge(t.priority)}
                    </div>
                    <p class="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-snug">${t.title}</p>
                    ${rem ? `<div><span class="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold border ${rem.color}">${rem.label}</span></div>` : ''}
                    <div class="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
                      <span class="inline-flex items-center gap-1">${getIcon('calendar', 'w-3 h-3')}${t.dueDate}</span>
                      <span class="font-semibold text-teal-600 dark:text-teal-400">${logged.toFixed(1)}h / ${t.estHours}h</span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');
    }

    let draggedTaskId = null;
    function handleDragStart(e, taskId) {
      draggedTaskId = taskId;
      e.currentTarget.classList.add('dragging');
    }
    function handleDragEnd(e) {
      e.currentTarget.classList.remove('dragging');
      document.querySelectorAll('.kanban-col').forEach(c => c.classList.remove('drag-over'));
    }
    function handleDragOver(e) {
      e.preventDefault();
      e.currentTarget.classList.add('drag-over');
    }
    function handleDragLeave(e) {
      e.currentTarget.classList.remove('drag-over');
    }
    function handleDropTask(e, newStatus) {
      e.preventDefault();
      e.currentTarget.classList.remove('drag-over');
      if (draggedTaskId) {
        updateTaskStatus(draggedTaskId, newStatus);
        draggedTaskId = null;
      }
    }

    function updateTaskStatus(taskId, newStatus) {
      const task = appState.tasks.find(t => t.id === taskId);
      if (task && task.status !== newStatus) {
        task.status = newStatus;
        appendAuditLog('TASK_MOVED', 'Task', `${task.key} moved to ${newStatus}`);
        saveState();
        refreshAllUI();
        showToast(`${task.key} moved to ${newStatus}`, 'info');
      }
    }

    // -------------------- TASK MODAL --------------------
    function toggleInlineSpaceCreator(forceState = null) {
      isCreatingInlineSpace = forceState !== null ? forceState : !isCreatingInlineSpace;
      const existingWrap = document.getElementById('existingSpaceSelectWrap');
      const inlineWrap = document.getElementById('inlineNewSpaceWrap');
      const btnToggle = document.getElementById('btnToggleInlineSpace');

      if (isCreatingInlineSpace) {
        existingWrap.classList.add('hidden');
        inlineWrap.classList.remove('hidden');
        btnToggle.textContent = appState.spaces.length > 0 ? '← Pick existing space' : '';
        setTimeout(() => document.getElementById('inlineSpaceNameInput').focus(), 50);
      } else {
        existingWrap.classList.remove('hidden');
        inlineWrap.classList.add('hidden');
        btnToggle.textContent = '+ Create new space inline';
      }
    }

    function openTaskModal(taskId = null, defaultSpaceId = null, defaultDueDate = null, defaultStatus = 'To Do') {
      syncGlobalSelectors();
      const modal = document.getElementById('taskModal');
      document.getElementById('taskForm').reset();
      document.getElementById('editTaskId').value = '';

      if (appState.spaces.length === 0) {
        toggleInlineSpaceCreator(true);
      } else {
        toggleInlineSpaceCreator(false);
      }

      if (taskId) {
        const t = appState.tasks.find(item => item.id === taskId);
        if (!t) return;
        document.getElementById('taskModalTitle').textContent = `Edit Task (${t.key})`;
        document.getElementById('editTaskId').value = t.id;
        document.getElementById('taskProjectInput').value = t.spaceId;
        document.getElementById('taskTypeInput').value = t.type;
        document.getElementById('taskTitleInput').value = t.title;
        document.getElementById('taskStatusInput').value = t.status;
        document.getElementById('taskPriorityInput').value = t.priority;
        document.getElementById('taskEstHoursInput').value = t.estHours;
        document.getElementById('taskDueDateInput').value = t.dueDate;
        document.getElementById('taskReminderInput').value = t.reminder || '';
        document.getElementById('taskNotesInput').value = t.notes || '';
      } else {
        const targetSpaceId = defaultSpaceId || currentActiveSpaceId;
        const targetSpace = targetSpaceId ? getSpaceById(targetSpaceId) : null;
        document.getElementById('taskModalTitle').textContent = targetSpace
          ? `Add Task to ${targetSpace.name}`
          : (defaultDueDate ? `Schedule Task for ${defaultDueDate}` : 'Create New Task');

        if (targetSpaceId) document.getElementById('taskProjectInput').value = targetSpaceId;
        document.getElementById('taskDueDateInput').value = defaultDueDate || TODAY_STR;
        document.getElementById('taskStatusInput').value = defaultStatus || 'To Do';
      }

      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeTaskModal() {
      const modal = document.getElementById('taskModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function handleTaskFormSubmit(e) {
      e.preventDefault();
      let spaceId = document.getElementById('taskProjectInput').value;

      if (isCreatingInlineSpace) {
        const newSpaceName = document.getElementById('inlineSpaceNameInput').value.trim();
        if (!newSpaceName) {
          showToast('Please enter a Project Space name.', 'error');
          return;
        }
        const rawKey = document.getElementById('inlineSpaceKeyInput').value.trim().toUpperCase();
        const code = rawKey || newSpaceName.split(/\s+/).map(w => w[0]).join('').slice(0, 4).toUpperCase() || 'PRJ';
        const palette = ['#0d9488', '#2563eb', '#7c3aed', '#d97706', '#e11d48', '#059669'];
        const color = palette[appState.spaces.length % palette.length];

        spaceId = 'sp_' + Date.now();
        appState.spaces.push({
          id: spaceId,
          name: newSpaceName,
          code,
          color,
          icon: 'folder',
          desc: ''
        });
      }

      if (!spaceId) {
        showToast('Please select or create a Project Space first.', 'error');
        return;
      }

      const id = document.getElementById('editTaskId').value;
      const type = document.getElementById('taskTypeInput').value;
      const title = document.getElementById('taskTitleInput').value.trim();
      const status = document.getElementById('taskStatusInput').value;
      const priority = document.getElementById('taskPriorityInput').value;
      const estHours = parseFloat(document.getElementById('taskEstHoursInput').value) || 1;
      const dueDate = document.getElementById('taskDueDateInput').value;
      const reminder = document.getElementById('taskReminderInput').value;
      const notes = document.getElementById('taskNotesInput').value.trim();

      if (id) {
        const idx = appState.tasks.findIndex(t => t.id === id);
        if (idx > -1) {
          appState.tasks[idx] = { ...appState.tasks[idx], spaceId, type, title, status, priority, estHours, dueDate, reminder, notes };
          appendAuditLog('TASK_UPDATED', 'Task', `Updated ${appState.tasks[idx].key}: ${title}`);
          showToast(`Updated task ${appState.tasks[idx].key}`, 'success');
        }
      } else {
        const sp = getSpaceById(spaceId);
        const existingCount = appState.tasks.filter(t => t.spaceId === spaceId).length;
        const key = `${sp.code}-${101 + existingCount}`;
        appState.tasks.push({
          id: 't_' + Date.now(),
          key,
          spaceId,
          type,
          title,
          status,
          priority,
          dueDate,
          reminder,
          estHours,
          notes
        });
        appendAuditLog('TASK_CREATED', 'Task', `Created ${key}: ${title}`);
        showToast(`Added ${key} to "${sp.name}"`, 'success');
      }

      saveState();
      closeTaskModal();
      refreshAllUI();
    }

    function deleteTask(taskId) {
      appState.tasks = appState.tasks.filter(t => t.id !== taskId);
      appState.timeLogs = appState.timeLogs.filter(l => l.taskId !== taskId);
      appendAuditLog('TASK_DELETED', 'Task', `Deleted task ID ${taskId}`);
      saveState();
      refreshAllUI();
      showToast('Task deleted.', 'info');
    }

    // -------------------- VIEW 4: INTERACTIVE CALENDAR --------------------
    function changeCalendarMonth(delta) {
      calendarViewDate.setMonth(calendarViewDate.getMonth() + delta);
      renderCalendar();
    }

    function goToCalendarToday() {
      calendarViewDate = new Date();
      renderCalendar();
    }

    function renderCalendar() {
      const year = calendarViewDate.getFullYear();
      const month = calendarViewDate.getMonth();
      const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      document.getElementById('calendarMonthTitle').textContent = `${monthNames[month]} ${year}`;

      const firstDayIndex = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const spFilter = document.getElementById('calendarProjectFilter')?.value || 'ALL';

      const grid = document.getElementById('calendarDaysGrid');
      let cellsHtml = '';

      for (let i = 0; i < firstDayIndex; i++) {
        cellsHtml += `<div class="min-h-[115px] bg-slate-50/60 dark:bg-slate-950/40 p-2"></div>`;
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const isToday = dateStr === TODAY_STR;
        const dayTasks = appState.tasks.filter(t => t.dueDate === dateStr && (spFilter === 'ALL' || t.spaceId === spFilter));
        const dayDeals = appState.deals.filter(d => d.followUpDate === dateStr);

        cellsHtml += `
          <div onclick="openTaskModal(null, null, '${dateStr}')" class="min-h-[115px] p-2 hover:bg-teal-50/40 dark:hover:bg-teal-950/20 transition cursor-pointer group flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-1.5">
                <span class="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${isToday ? 'bg-teal-600 text-white shadow-xs' : 'text-slate-700 dark:text-slate-300'}">
                  ${day}
                </span>
                <span class="opacity-0 group-hover:opacity-100 text-[10px] font-semibold text-teal-600 dark:text-teal-400 transition">+ Schedule</span>
              </div>
              <div class="space-y-1">
                ${dayDeals.map(d => `
                  <div onclick="event.stopPropagation(); openDealModal('${d.id}')"
                       class="px-2 py-1 rounded-md text-[10px] font-bold bg-emerald-600 text-white truncate shadow-2xs hover:opacity-90 transition"
                       title="CRM Deal Follow-Up: ${d.title} (${formatINR(d.value)})">
                    ₹ Follow-Up: ${d.title}
                  </div>
                `).join('')}
                ${dayTasks.map(t => {
                  const sp = getSpaceById(t.spaceId) || { color: '#64748b' };
                  return `
                    <div onclick="event.stopPropagation(); openTaskModal('${t.id}')"
                         class="px-2 py-1 rounded-md text-[11px] font-medium text-white truncate shadow-2xs hover:opacity-90 transition ${t.status === 'Done' ? 'line-through opacity-60' : ''}"
                         style="background-color:${sp.color}"
                         title="[${t.key}] ${t.title} (${t.status})">
                      ${t.key}: ${t.title}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        `;
      }

      grid.innerHTML = cellsHtml;
    }

    // -------------------- VIEW 5: DAILY TIME LOGS & STOPWATCH --------------------
    function formatSeconds(sec) {
      const h = String(Math.floor(sec / 3600)).padStart(2, '0');
      const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      return `${h}:${m}:${s}`;
    }

    function updateStopwatchUI() {
      const formatted = formatSeconds(timerSeconds);
      document.getElementById('stopwatchDisplay').textContent = formatted;
      document.getElementById('headerTimerText').textContent = formatted;

      const headerPill = document.getElementById('headerTimerPill');
      const btnStart = document.getElementById('btnStartTimer');
      const btnPause = document.getElementById('btnPauseTimer');
      const btnStop = document.getElementById('btnStopSaveTimer');

      if (isTimerRunning) {
        headerPill.classList.remove('hidden');
        headerPill.classList.add('flex');
        btnStart.classList.add('hidden');
        btnPause.classList.remove('hidden');
        btnStop.classList.remove('hidden');
      } else {
        btnStart.classList.remove('hidden');
        btnPause.classList.add('hidden');
        if (timerSeconds > 0) {
          btnStop.classList.remove('hidden');
        } else {
          btnStop.classList.add('hidden');
          headerPill.classList.add('hidden');
          headerPill.classList.remove('flex');
        }
      }
    }

    function startStopwatch() {
      const taskId = document.getElementById('timerTaskSelect').value;
      if (!taskId) {
        showToast('Please select a Project Space and Task first.', 'error');
        return;
      }
      if (isTimerRunning) return;
      isTimerRunning = true;
      timerInterval = setInterval(() => {
        timerSeconds++;
        updateStopwatchUI();
      }, 1000);
      updateStopwatchUI();
    }

    function pauseStopwatch() {
      isTimerRunning = false;
      clearInterval(timerInterval);
      updateStopwatchUI();
    }

    function stopAndLogStopwatch() {
      pauseStopwatch();
      if (timerSeconds < 10) {
        timerSeconds = 0;
        updateStopwatchUI();
        showToast('Session too short (<10s) to log.', 'info');
        return;
      }
      const spaceId = document.getElementById('timerProjectSelect').value;
      const taskId = document.getElementById('timerTaskSelect').value;
      const hours = Math.max(0.1, parseFloat((timerSeconds / 3600).toFixed(2)));

      appState.timeLogs.unshift({
        id: 'l_' + Date.now(),
        date: TODAY_STR,
        spaceId,
        taskId,
        hours,
        notes: `Logged via Live Focus Timer (${formatSeconds(timerSeconds)})`
      });

      timerSeconds = 0;
      updateStopwatchUI();
      appendAuditLog('TIMELOG_ADDED', 'TimeLog', `Logged ${hours} hrs via focus timer`);
      saveState();
      refreshAllUI();
      showToast(`Logged ${hours} hrs to timesheet!`, 'success');
    }

    function quickStartTimerForTask(spaceId, taskId) {
      switchTab('timelogs');
      document.getElementById('timerProjectSelect').value = spaceId;
      populateTaskDropdown('timerProjectSelect', 'timerTaskSelect');
      document.getElementById('timerTaskSelect').value = taskId;
      startStopwatch();
    }

    function handleManualTimeLogSubmit(e) {
      e.preventDefault();
      const date = document.getElementById('logDateInput').value;
      const spaceId = document.getElementById('logProjectSelect').value;
      const taskId = document.getElementById('logTaskSelect').value;
      const hours = parseFloat(document.getElementById('logHoursInput').value);
      const notes = document.getElementById('logNotesInput').value.trim();

      if (!spaceId || !taskId) {
        showToast('Please select a valid Project Space and Task.', 'error');
        return;
      }

      appState.timeLogs.unshift({
        id: 'l_' + Date.now(),
        date,
        spaceId,
        taskId,
        hours,
        notes: notes || 'Daily work session'
      });

      document.getElementById('logHoursInput').value = '';
      document.getElementById('logNotesInput').value = '';
      appendAuditLog('TIMELOG_ADDED', 'TimeLog', `Logged ${hours} hrs manually`);
      saveState();
      refreshAllUI();
      showToast(`Logged ${hours} hrs successfully!`, 'success');
    }

    function deleteTimeLog(logId) {
      appState.timeLogs = appState.timeLogs.filter(l => l.id !== logId);
      saveState();
      refreshAllUI();
      showToast('Time log entry removed.', 'info');
    }

    function renderTimeLogs() {
      const dateInput = document.getElementById('logDateInput');
      if (dateInput && !dateInput.value) dateInput.value = TODAY_STR;

      const filterSpace = document.getElementById('timeLogFilterProject')?.value || 'ALL';
      const logs = appState.timeLogs
        .filter(l => filterSpace === 'ALL' || l.spaceId === filterSpace)
        .sort((a, b) => b.date.localeCompare(a.date));

      const totalHrs = logs.reduce((s, l) => s + Number(l.hours || 0), 0);
      document.getElementById('totalFilteredHoursBadge').textContent = `Total: ${totalHrs.toFixed(2)} hrs`;

      const tbody = document.getElementById('timeLogsTableBody');
      if (logs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="py-10 text-center text-xs text-slate-400">No time logs recorded yet.</td></tr>`;
        return;
      }

      tbody.innerHTML = logs.map(l => {
        const sp = getSpaceById(l.spaceId) || { name: 'Space', color: '#64748b' };
        const task = appState.tasks.find(t => t.id === l.taskId) || { key: 'TASK', title: 'Deleted Task' };
        return `
          <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
            <td class="py-3 px-4 whitespace-nowrap text-xs font-semibold text-slate-700 dark:text-slate-300">${l.date}</td>
            <td class="py-3 px-4 whitespace-nowrap">
              <span class="px-2.5 py-1 rounded-lg text-xs font-semibold text-white" style="background-color:${sp.color}">${sp.name}</span>
            </td>
            <td class="py-3 px-4">
              <span class="font-bold text-xs text-slate-500 mr-1">${task.key}</span>
              <span class="font-medium text-xs sm:text-sm text-slate-900 dark:text-white">${task.title}</span>
            </td>
            <td class="py-3 px-4 text-xs text-slate-500 dark:text-slate-400 max-w-xs truncate">${l.notes || '-'}</td>
            <td class="py-3 px-4 text-right whitespace-nowrap font-bold text-teal-600 dark:text-teal-400 text-xs sm:text-sm">${Number(l.hours).toFixed(2)} hrs</td>
            <td class="py-3 px-4 text-right whitespace-nowrap">
              <button onclick="deleteTimeLog('${l.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950 cursor-pointer" title="Delete Entry">
                ${getIcon('trash', 'w-3.5 h-3.5')}
              </button>
            </td>
          </tr>
        `;
      }).join('');
    }

    // -------------------- PROFILE & ACCOUNT SETTINGS --------------------
    function getInitials(name) {
      return (name || 'NF').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'NF';
    }

    function renderAvatarBadge(el, user) {
      if (!el || !user) return;
      if (user.avatarUrl) {
        el.style.backgroundColor = 'transparent';
        el.innerHTML = `<img src="${user.avatarUrl}" alt="${user.name}" class="w-full h-full object-cover" />`;
      } else {
        el.style.backgroundColor = user.avatarColor || '#0d9488';
        el.textContent = getInitials(user.name);
      }
    }

    function renderUserProfileUI() {
      const user = appState.auth?.user || {};
      const username = user.username || (user.email ? user.email.split('@')[0] : 'member');

      renderAvatarBadge(document.getElementById('headerUserAvatar'), user);
      renderAvatarBadge(document.getElementById('dropdownUserAvatar'), user);

      const hName = document.getElementById('headerUserName');
      const hHandle = document.getElementById('headerUserHandle');
      const dName = document.getElementById('dropdownUserName');
      const dHandle = document.getElementById('dropdownUserHandle');
      const dEmail = document.getElementById('dropdownUserEmail');

      if (hName) hName.textContent = user.name || 'Member';
      if (hHandle) hHandle.textContent = `@${username}`;
      if (dName) dName.textContent = user.name || 'Member';
      if (dHandle) dHandle.textContent = `@${username}`;
      if (dEmail) dEmail.textContent = user.email || '';
    }

    function toggleFieldVisibility(inputId, btnId) {
      const inp = document.getElementById(inputId);
      const btn = document.getElementById(btnId);
      if (!inp || !btn) return;
      if (inp.type === 'password') {
        inp.type = 'text';
        btn.textContent = 'Hide';
      } else {
        inp.type = 'password';
        btn.textContent = 'Show';
      }
    }

    function toggleProfileDropdown() {
      document.getElementById('profileDropdownMenu')?.classList.toggle('hidden');
    }

    function handleWorkspaceLogout() {
      appState.auth.loggedIn = false;
      appState.auth.token = null;
      appState.spaces = [];
      appState.tasks = [];
      appState.timeLogs = [];
      currentActiveSpaceId = null;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      window.location.href = 'login.html';
    }

    function openAccountSettingsModal() {
      const user = appState.auth?.user || {};
      tempSettingsAvatarUrl = user.avatarUrl || '';
      tempSettingsAvatarColor = user.avatarColor || '#0d9488';

      document.getElementById('accNameInput').value = user.name || '';
      document.getElementById('accUsernameInput').value = user.username || (user.email ? user.email.split('@')[0] : '');
      document.getElementById('accEmailInput').value = user.email || '';
      document.getElementById('accDeptInput').value = user.dept || '';
      document.getElementById('accNewPasswordInput').value = '';
      document.getElementById('accNewPasswordInput').type = 'password';
      document.getElementById('btnToggleAccPwd').textContent = 'Show';
      document.getElementById('settingsRoleBadge').textContent = user.role || 'Member';

      renderAvatarBadge(document.getElementById('settingsAvatarPreview'), {
        name: user.name,
        avatarUrl: tempSettingsAvatarUrl,
        avatarColor: tempSettingsAvatarColor
      });

      const modal = document.getElementById('accountSettingsModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeAccountSettingsModal() {
      const modal = document.getElementById('accountSettingsModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function handleSettingsAvatarUpload(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        tempSettingsAvatarUrl = e.target.result;
        renderAvatarBadge(document.getElementById('settingsAvatarPreview'), {
          name: document.getElementById('accNameInput').value,
          avatarUrl: tempSettingsAvatarUrl,
          avatarColor: tempSettingsAvatarColor
        });
      };
      reader.readAsDataURL(file);
    }

    function clearSettingsAvatar() {
      tempSettingsAvatarUrl = '';
      renderAvatarBadge(document.getElementById('settingsAvatarPreview'), {
        name: document.getElementById('accNameInput').value,
        avatarUrl: '',
        avatarColor: tempSettingsAvatarColor
      });
    }

    function pickSettingsAvatarColor(hex) {
      tempSettingsAvatarColor = hex;
      tempSettingsAvatarUrl = '';
      renderAvatarBadge(document.getElementById('settingsAvatarPreview'), {
        name: document.getElementById('accNameInput').value,
        avatarUrl: '',
        avatarColor: tempSettingsAvatarColor
      });
    }

    async function handleAccountSettingsSubmit(e) {
      e.preventDefault();
      const name = document.getElementById('accNameInput').value.trim();
      const username = document.getElementById('accUsernameInput').value.trim().replace(/^@+/, '');
      const email = document.getElementById('accEmailInput').value.trim().toLowerCase();
      const dept = document.getElementById('accDeptInput').value.trim();
      const newPassword = document.getElementById('accNewPasswordInput').value;

      if (appState.auth?.token) {
        try {
          const res = await wsApiFetch('/auth/profile', {
            method: 'PATCH',
            body: JSON.stringify({
              name,
              username,
              email,
              dept,
              avatarColor: tempSettingsAvatarColor,
              avatarUrl: tempSettingsAvatarUrl,
              ...(newPassword && newPassword.length >= 6 ? { newPassword } : {})
            })
          });
          appState.auth.user = {
            ...appState.auth.user,
            ...res.user,
            username: res.user.username || username
          };
          appendAuditLog('PROFILE_UPDATED', 'User', `Updated account profile for ${email}`);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
          renderUserProfileUI();
          closeAccountSettingsModal();
          showToast('Profile settings saved!', 'success');
          return;
        } catch (err) {
          showToast(err.message || 'Could not update profile.', 'error');
          return;
        }
      }

      appState.auth.user = {
        ...appState.auth.user,
        name,
        username,
        email,
        dept,
        avatarColor: tempSettingsAvatarColor,
        avatarUrl: tempSettingsAvatarUrl
      };
      appendAuditLog('PROFILE_UPDATED', 'User', `Updated local profile for ${email}`);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      renderUserProfileUI();
      closeAccountSettingsModal();
      showToast('Profile updated!', 'success');
    }

    // -------------------- TOAST FEEDBACK --------------------
    function showToast(message, type = 'success') {
      const container = document.getElementById('toastContainer');
      const colors = {
        success: 'bg-slate-900 dark:bg-teal-950 text-white border-teal-500',
        info: 'bg-slate-900 text-white border-slate-700',
        error: 'bg-rose-950 text-rose-100 border-rose-500'
      };
      const icons = {
        success: '<span class="text-teal-400 inline-flex">' + getIcon('check-circle', 'w-4 h-4') + '</span>',
        info: '<span class="text-sky-400 inline-flex">' + getIcon('info', 'w-4 h-4') + '</span>',
        error: '<span class="text-rose-400 inline-flex">' + getIcon('alert-triangle', 'w-4 h-4') + '</span>'
      };

      const toast = document.createElement('div');
      toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-lg text-xs font-medium transition-all duration-300 ${colors[type] || colors.info}`;
      toast.innerHTML = `${icons[type] || icons.info}<span>${message}</span>`;
      container.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    }

    // -------------------- UNIVERSAL DRAG & DROP BLOCK REORDERING ENGINE --------------------
    let activeDraggedBlock = null;
    let activeDraggedZoneGroup = null;

    function initUniversalBlockDragAndDrop() {
      appState.layoutOrders = appState.layoutOrders || {};

      // 1. Restore saved block orders per zone (supports cross-column record cards too)
      const zones = document.querySelectorAll('[data-dnd-zone]');
      zones.forEach(zone => {
        const zoneId = zone.getAttribute('data-dnd-zone');
        const savedOrder = appState.layoutOrders[zoneId];
        if (Array.isArray(savedOrder) && savedOrder.length > 0) {
          savedOrder.forEach(blockId => {
            const el = document.querySelector(`[data-block-id="${blockId}"]`);
            if (el) zone.appendChild(el);
          });
        }

        // Bind zone-level drop handlers (allows dropping into empty columns/containers)
        if (!zone.dataset.dndBound) {
          zone.dataset.dndBound = 'true';
          zone.addEventListener('dragover', e => {
            if (!activeDraggedBlock) return;
            const targetGroup = zone.getAttribute('data-dnd-group') || zone.getAttribute('data-dnd-zone');
            if (targetGroup !== activeDraggedZoneGroup) return;
            e.preventDefault();
            zone.classList.add('drag-over');
          });
          zone.addEventListener('dragleave', () => {
            zone.classList.remove('drag-over');
          });
          zone.addEventListener('drop', e => {
            zone.classList.remove('drag-over');
            if (!activeDraggedBlock) return;
            const targetGroup = zone.getAttribute('data-dnd-group') || zone.getAttribute('data-dnd-zone');
            if (targetGroup !== activeDraggedZoneGroup) return;
            e.preventDefault();
            const targetBlock = e.target.closest('[data-block-id]');
            if (targetBlock && targetBlock !== activeDraggedBlock && targetBlock.parentElement === zone) {
              const rect = targetBlock.getBoundingClientRect();
              const isAfter = (e.clientY - rect.top) > rect.height / 2 || (e.clientX - rect.left) > rect.width / 2;
              zone.insertBefore(activeDraggedBlock, isAfter ? targetBlock.nextSibling : targetBlock);
            } else if (!targetBlock || targetBlock === activeDraggedBlock) {
              zone.appendChild(activeDraggedBlock);
            }
            persistAllZoneOrders();
          });
        }
      });

      // 2. Make every [data-block-id] card/widget draggable
      document.querySelectorAll('[data-block-id]').forEach(block => {
        block.setAttribute('draggable', 'true');
        if (block.dataset.dndBlockBound) return;
        block.dataset.dndBlockBound = 'true';

        block.addEventListener('dragstart', e => {
          // Don't hijack drag when user is typing in inputs/selects/textareas
          if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(e.target.tagName)) {
            e.preventDefault();
            return;
          }
          e.stopPropagation();
          activeDraggedBlock = block;
          const parentZone = block.closest('[data-dnd-zone]');
          activeDraggedZoneGroup = parentZone
            ? (parentZone.getAttribute('data-dnd-group') || parentZone.getAttribute('data-dnd-zone'))
            : null;
          block.classList.add('widget-block-dragging');
          e.dataTransfer.effectAllowed = 'move';
        });

        block.addEventListener('dragover', e => {
          if (!activeDraggedBlock || activeDraggedBlock === block) return;
          const parentZone = block.closest('[data-dnd-zone]');
          const targetGroup = parentZone
            ? (parentZone.getAttribute('data-dnd-group') || parentZone.getAttribute('data-dnd-zone'))
            : null;
          if (targetGroup !== activeDraggedZoneGroup) return;
          e.preventDefault();
          e.stopPropagation();
          block.classList.add('widget-block-drop-target');
        });

        block.addEventListener('dragleave', () => {
          block.classList.remove('widget-block-drop-target');
        });

        block.addEventListener('drop', e => {
          block.classList.remove('widget-block-drop-target');
          if (!activeDraggedBlock || activeDraggedBlock === block) return;
          const parentZone = block.closest('[data-dnd-zone]');
          const targetGroup = parentZone
            ? (parentZone.getAttribute('data-dnd-group') || parentZone.getAttribute('data-dnd-zone'))
            : null;
          if (!parentZone || targetGroup !== activeDraggedZoneGroup) return;
          e.preventDefault();
          e.stopPropagation();
          const rect = block.getBoundingClientRect();
          const isAfter = (e.clientY - rect.top) > rect.height / 2;
          parentZone.insertBefore(activeDraggedBlock, isAfter ? block.nextSibling : block);
          persistAllZoneOrders();
        });

        block.addEventListener('dragend', () => {
          block.classList.remove('widget-block-dragging');
          document.querySelectorAll('.widget-block-drop-target').forEach(el => el.classList.remove('widget-block-drop-target'));
          document.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
          activeDraggedBlock = null;
          activeDraggedZoneGroup = null;
        });
      });
    }

    function persistAllZoneOrders() {
      appState.layoutOrders = appState.layoutOrders || {};
      document.querySelectorAll('[data-dnd-zone]').forEach(zone => {
        const zoneId = zone.getAttribute('data-dnd-zone');
        const ids = Array.from(zone.children)
          .map(ch => ch.getAttribute('data-block-id'))
          .filter(Boolean);
        if (ids.length > 0) {
          appState.layoutOrders[zoneId] = ids;
        }
      });
      saveState();
      showToast('Layout order saved!', 'info');
    }

    function resetAllCustomLayouts() {
      appState.layoutOrders = {};
      saveState();
      location.reload();
    }

    // -------------------- MASTER REFRESH & BOOTSTRAP --------------------
    function refreshAllUI() {
      renderUserProfileUI();
      syncGlobalSelectors();
      renderDashboard();
      renderDealsView();
      if (currentRecordContext) {
        renderObjectRecordView();
      }
      renderLeadsView()
      renderAutomationsAndAIView();
      renderMarketingFormsView();
      renderGovernanceView();
      if (currentActiveSpaceId) {
        renderSpaceDetailView();
      }
      renderTasksView();
      renderCalendar();
      renderTimeLogs();
      initUniversalBlockDragAndDrop();
    }

    window.addEventListener('DOMContentLoaded', async () => {
      hydrateStaticIcons();

      const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      document.getElementById('currentDateLabel').textContent = new Date().toLocaleDateString('en-US', options);

      loadState();
      applySidebarCollapseState();
      refreshAllUI();
      switchTab('dashboard');
      await pullWorkspaceFromMongoDB();
    });
