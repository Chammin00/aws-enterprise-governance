/* Shared Live Bird's-Eye Architecture Flowchart Reference Widget for AWS Exam Simulators (SAA-C03 & CLF-C02)
   - Zero spoilers before answer check: highlights ONLY neutral context services mentioned in the question stem.
   - After Check Answer (Study Mode) or on Post-Exam Review: highlights the exact answer architecture in green + animated edges.
   - Lazy-loads aws-architecture-birdseye.html?embed=1 on first open (0 RAM when closed) and syncs via postMessage instantly. */
(function () {
  'use strict';

  const NODE_MATCHERS = [
    ['route53', /route\s*53|\bdns\b|hosted zone|failover routing|geolocation|latency-based/i],
    ['cloudfront', /cloudfront|\bcdn\b|edge location|\boac\b|signed cookie|lambda@edge/i],
    ['waf_shield', /\bwaf\b|aws shield|ddos|sql injection|\bxss\b|firewall manager/i],
    ['global_accel', /global accelerator|anycast/i],
    ['hybrid', /direct connect|site-to-site vpn|client vpn|transit gateway|\btgw\b|outposts|local zones|wavelength/i],
    ['cognito', /cognito|user pool|social login/i],
    ['apigw', /api gateway|websocket api|rest api/i],
    ['elb', /load balanc|\balb\b|\bnlb\b|\bgwlb\b|\belb\b|target group|connection draining/i],
    ['vpc_net', /\bvpc\b|subnet|nat gateway|internet gateway|\bigw\b|security group|network acl|\bnacl\b|vpc endpoint|privatelink|vpc peering|egress-only/i],
    ['ec2', /\bec2\b|auto scaling|spot instance|reserved instance|savings plan|dedicated host|placement group|\bami\b|bastion/i],
    ['containers', /\becs\b|\beks\b|fargate|docker|kubernetes|\becr\b/i],
    ['lambda', /\blambda\b|serverless function|cold start|provisioned concurrency/i],
    ['paas', /beanstalk|lightsail|app runner|aws batch/i],
    ['sqs', /\bsqs\b|message queue|dead-letter|visibility timeout|long polling|amazon mq/i],
    ['sns', /\bsns\b|pub\/sub|fan-out/i],
    ['eventbridge', /eventbridge|appflow|event bus/i],
    ['step_fn', /step functions|state machine/i],
    ['s3', /\bs3\b|glacier|intelligent-tiering|object lock|presigned url|requester pays|s3 tables|snowball|snowcone|storage gateway|datasync|transfer family/i],
    ['ebs_efs', /\bebs\b|\befs\b|\bfsx\b|instance store|\bgp3\b|\bio2\b|\bst1\b|\bsmb\b|\bnfs\b|lustre/i],
    ['rds', /\brds\b|aurora|multi-az|read replica|rds proxy|\bdms\b|relational database/i],
    ['dynamodb', /dynamodb|\bdax\b|nosql/i],
    ['elasticache', /elasticache|redis|memcached|memorydb/i],
    ['redshift', /redshift|neptune|documentdb|timestream|data warehouse/i],
    ['kinesis', /kinesis|firehose/i],
    ['athena_glue', /athena|aws glue|\bemr\b|lake formation|parquet|spark|hadoop/i],
    ['quicksight', /quicksight|bi dashboard/i],
    ['ai_ml', /bedrock|sagemaker|textract|rekognition|comprehend|polly|transcribe|translate|\blex\b|kendra|personalize|forecast|fraud detector|amazon q/i],
    ['iam_org', /\biam\b|root user|\bmfa\b|identity center|\bsso\b|organizations|\bscp\b|control tower|artifact|access analyzer|credential report|directory service|resource access manager|\bram\b|consolidated billing|support plan|trusted advisor|budgets|cost explorer|pricing calculator/i],
    ['kms_secrets', /\bkms\b|cloudhsm|secrets manager|parameter store|\bacm\b|certificate manager|appconfig/i],
    ['obs_audit', /cloudwatch|cloudtrail|aws config|x-ray|health dashboard/i],
    ['sec_trio', /guardduty|inspector|macie|security hub|detective/i],
    ['cicd_iac', /cloudformation|\bcdk\b|codepipeline|codebuild|codedeploy|codecommit|systems manager|\bssm\b|session manager|service catalog|license manager|migration hub|elastic disaster recovery|device farm/i]
  ];

  function detectNodes(text) {
    const s = String(text || '');
    const found = [];
    for (let i = 0; i < NODE_MATCHERS.length; i++) {
      if (NODE_MATCHERS[i][1].test(s)) found.push(NODE_MATCHERS[i][0]);
    }
    return found;
  }

  let depth = 'saa';
  let isOpen = false;
  let frameLoaded = false;
  let lastPayload = null;
  let dockEl = null;
  let frameEl = null;
  let hudToggleBtn = null;

  function injectStyles() {
    if (document.getElementById('birdseyeRefStyles')) return;
    const st = document.createElement('style');
    st.id = 'birdseyeRefStyles';
    st.textContent = `
      .birdseye-dock {
        display: none;
        background: var(--bg-surface, #161b22);
        border: 1px solid rgba(56,189,248,0.55);
        border-radius: 10px;
        margin-bottom: 16px;
        overflow: hidden;
        box-shadow: 0 8px 28px rgba(0,0,0,0.35);
      }
      .birdseye-dock.open { display: block; }
      .birdseye-dock-bar {
        display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
        gap: 10px; padding: 10px 14px;
        background: rgba(56,189,248,0.08);
        border-bottom: 1px solid var(--border-default, #30363d);
      }
      .birdseye-dock-title { font-size: 13px; font-weight: 700; color: #38bdf8; }
      .birdseye-dock-sub { font-size: 11.5px; color: var(--text-secondary, #8b949e); }
      .birdseye-dock iframe {
        width: 100%; height: 610px; border: none; display: block; background: #0d1117;
      }
      @media (max-width: 960px) { .birdseye-dock iframe { height: 760px; } }
      .btn-map-active { border-color: #38bdf8 !important; background: rgba(56,189,248,0.16) !important; color: #38bdf8 !important; }
    `;
    document.head.appendChild(st);
  }

  function ensureDock() {
    if (dockEl) return dockEl;
    injectStyles();
    dockEl = document.createElement('section');
    dockEl.id = 'birdseyeRefDock';
    dockEl.className = 'birdseye-dock';
    dockEl.innerHTML = `
      <div class="birdseye-dock-bar">
        <div>
          <div class="birdseye-dock-title">AWS End-to-End Bird's-Eye Architecture Flowchart Reference</div>
          <div class="birdseye-dock-sub" id="birdseyeDockSub">Auto-syncs with your current question (spoiler-free until you check your answer)</div>
        </div>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <a id="birdseyeOpenTab" href="aws-architecture-birdseye.html" target="_blank" rel="noopener" class="btn">Open Fullscreen &nearr;</a>
          <button type="button" class="btn" id="birdseyeCloseBtn">Hide Flow Chart</button>
        </div>
      </div>
      <iframe id="birdseyeRefFrame" title="AWS End-to-End Bird's-Eye Architecture Flowchart Reference"></iframe>
    `;
    const examView = document.getElementById('examView');
    if (examView && examView.parentNode) {
      examView.parentNode.insertBefore(dockEl, examView);
    } else {
      document.body.appendChild(dockEl);
    }
    frameEl = document.getElementById('birdseyeRefFrame');
    document.getElementById('birdseyeCloseBtn').onclick = () => setOpen(false);
    frameEl.addEventListener('load', () => {
      frameLoaded = true;
      pushPayload();
    });
    return dockEl;
  }

  function buildPayload(q, revealed) {
    if (!q) return { type: 'birdseye_sync', depth, ctxIds: [], ansIds: [], revealed: false, label: '' };
    const ctxIds = detectNodes(q.prompt);
    let ansIds = [];
    if (revealed) {
      const correctOptText = (q.options || [])
        .filter(o => (q.answers || []).includes(o.key))
        .map(o => o.text)
        .join(' ');
      ansIds = detectNodes(correctOptText + ' ' + (q.rationale || ''));
    }
    return {
      type: 'birdseye_sync',
      depth,
      ctxIds,
      ansIds,
      revealed: Boolean(revealed),
      label: `Q${q.id}${q.task ? ' (' + q.task + ')' : ''}`
    };
  }

  function pushPayload() {
    if (!isOpen || !frameEl) return;
    const p = lastPayload || { type: 'birdseye_sync', depth, ctxIds: [], ansIds: [], revealed: false, label: '' };
    const tabLink = document.getElementById('birdseyeOpenTab');
    if (tabLink) tabLink.href = `aws-architecture-birdseye.html?depth=${depth}`;
    if (!frameEl.getAttribute('src')) {
      const qs = new URLSearchParams({
        embed: '1',
        depth,
        ctx: (p.ctxIds || []).join(','),
        ans: (p.ansIds || []).join(','),
        revealed: p.revealed ? '1' : '0',
        label: p.label || ''
      });
      frameEl.src = 'aws-architecture-birdseye.html?' + qs.toString();
      return;
    }
    if (frameLoaded && frameEl.contentWindow) {
      try { frameEl.contentWindow.postMessage(p, '*'); } catch (_) {}
    }
  }

  function setOpen(open) {
    ensureDock();
    isOpen = Boolean(open);
    dockEl.classList.toggle('open', isOpen);
    if (hudToggleBtn) {
      hudToggleBtn.classList.toggle('btn-map-active', isOpen);
      hudToggleBtn.textContent = isOpen ? 'Hide Flow Chart' : 'Flow Chart Reference';
    }
    if (isOpen) {
      pushPayload();
      try { dockEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) {}
    }
  }

  window.BirdseyeRef = {
    detectNodes,
    init: function (opts) {
      depth = (opts && opts.depth === 'clf') ? 'clf' : 'saa';
      ensureDock();
      hudToggleBtn = document.getElementById('btnToggleFlowChart');
      if (hudToggleBtn) {
        hudToggleBtn.onclick = () => {
          if (window.SonicSFX) window.SonicSFX.play('jump');
          setOpen(!isOpen);
        };
      }
      const ratBtn = document.getElementById('btnShowFlowRationale');
      if (ratBtn) {
        ratBtn.onclick = () => {
          if (window.SonicSFX) window.SonicSFX.play('ring');
          setOpen(true);
        };
      }
    },
    syncQuestion: function (q, revealed) {
      lastPayload = buildPayload(q, revealed);
      if (isOpen) pushPayload();
    },
    openForQuestion: function (q, revealed) {
      lastPayload = buildPayload(q, revealed);
      setOpen(true);
    },
    close: function () { setOpen(false); }
  };
})();
