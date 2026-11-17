
      const i18n = {
        zh: { products: '产品中心', films: '膜材中心', news: '资讯中心', contact: 'Contact us' },
        en: { products: 'Products', films: 'Films', news: 'News', contact: 'Contact us' }
      };
      let cur = 'zh';
      function applyLang(l) {
        document.documentElement.lang = l;
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
          el.textContent = i18n[l][el.getAttribute('data-i18n')];
        });
        var lt = document.querySelector('.lang-text');
        if (lt) lt.textContent = (l === 'zh') ? '中' : 'EN';
      }
      applyLang(cur);
      var btn = document.querySelector('.lang-switch');
      if (btn) btn.addEventListener('click', function () {
        cur = (cur === 'zh') ? 'en' : 'zh';
        applyLang(cur);
      });

      /* ========== 搜索 ========== */
      var searchBtn = document.querySelector('.search-btn');
      var overlay = document.getElementById('searchOverlay');
      var searchInput = document.getElementById('searchInput');
      var searchClose = document.getElementById('searchClose');

      function openSearch() {
        overlay.classList.add('open');
        searchBtn.setAttribute('aria-expanded', 'true');
        // 等过渡开始后再聚焦,避免偏移
        setTimeout(function () { searchInput.focus(); }, 60);
      }
      function closeSearch() {
        overlay.classList.remove('open');
        searchBtn.setAttribute('aria-expanded', 'false');
        searchBtn.focus();
      }

      if (searchBtn) {
        searchBtn.setAttribute('aria-expanded', 'false');
        searchBtn.addEventListener('click', openSearch);
      }
      if (searchClose) searchClose.addEventListener('click', closeSearch);
      // 点击遮罩空白处关闭
      if (overlay) overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeSearch();
      });
      // Esc 关闭
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay && overlay.classList.contains('open')) closeSearch();
      });
      // Enter 提交(暂只做演示,不真跳转)
      if (searchInput) searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          var q = searchInput.value.trim();
          if (q) console.log('搜索:', q);
        }
      });

      /* ========== 海报轮播切换 ========== */
      var LOCALE = document.body && (document.body.getAttribute('data-locale') || 'zh');
      var POSTERS = {
        zh: [
          {
            bgType: 'image',
            bg: '/assets/img/ad-bg.webp',
            logoType: 'svg',
            logo: '/assets/img/tolrite-title.svg',
            titleText: '',
            subtitle: 'HYDRO FORCE PRO-MEMBRANE',
            badge: '红标',
            features: [
              { n: '001', label: '高水压防护系统', desc: '经循环防水测试', logo: '/assets/img/logo-tolrite.svg' },
              { n: '002', label: '超弹韧膜', desc: '超弹薄膜 · 高回弹', logo: '/assets/img/logo-techskin.svg' },
              { n: '003', label: '零膨胀膜基 采用微孔疏水分子结构', desc: '遇水体积变化小 · 透湿稳定', logo: '/assets/img/logo-tolrite.svg' }
            ],
            brandLogos: ['/assets/img/logo-tolrite.svg']
          },
          {
            bgType: 'gradient',
            bgGradient: 'linear-gradient(135deg, #0a1e3f 0%, #173a5a 100%)',
            logoType: 'text',
            titleText: 'TECHSKIN',
            subtitle: 'BREATHABLE DEFENSE SYSTEM',
            badge: '科技',
            features: [
              { n: '001', label: '超薄透气薄膜', desc: '透湿量 >8000g/m²·24h 体感干爽', logo: null },
              { n: '002', label: '轻量防护', desc: '单位克重降低 35% 防护不减', logo: null },
              { n: '003', label: '柔性贴合', desc: '随体拉伸 活动无束缚', logo: null }
            ],
            brandLogos: ['/assets/img/logo-techskin.svg']
          },
          {
            bgType: 'gradient',
            bgGradient: 'linear-gradient(135deg, #0b1f3a 0%, #143f4a 100%)',
            logoType: 'text',
            titleText: '户外防护',
            subtitle: 'OUTDOOR PROTECTION MATERIALS',
            badge: '防护',
            features: [
              { n: '001', label: '防泼水整理', desc: '表面张力 >130° 雨水滚落', logo: null },
              { n: '002', label: '防风保暖', desc: '风洞测试 透风量 <5CFM', logo: null },
              { n: '003', label: '耐磨抗撕', desc: 'Martindale >20000 次', logo: null }
            ],
            brandLogos: ['/assets/img/logo-tolrite.svg', '/assets/img/logo-techskin.svg']
          },
          {
            bgType: 'gradient',
            bgGradient: 'linear-gradient(135deg, #0a1730 0%, #1b2b46 100%)',
            logoType: 'text',
            titleText: '环保再生',
            subtitle: 'ECO RECYCLED MATERIALS',
            badge: '再生',
            features: [
              { n: '001', label: 'GRS 认证再生纤维', desc: '再生成分含量 >50%', logo: null },
              { n: '002', label: '循环利用', desc: '旧衣回收再造 闭环生产', logo: null },
              { n: '003', label: '低碳减排', desc: '单吨碳排降低 42%', logo: null }
            ],
            brandLogos: ['/assets/img/logo-tolrite.svg', '/assets/img/logo-techskin.svg']
          }
        ],
        en: [
          {
            bgType: 'image',
            bg: '/assets/img/ad-bg.webp',
            logoType: 'svg',
            logo: '/assets/img/tolrite-title.svg',
            titleText: '',
            subtitle: 'HYDRO FORCE PRO-MEMBRANE',
            badge: 'RED TAG',
            features: [
              { n: '001', label: 'High Water Pressure Protection', desc: 'Tested through repeated rain cycles', logo: '/assets/img/logo-tolrite.svg' },
              { n: '002', label: 'Ultra-Resilient Membrane', desc: 'Elastic film · high resilience', logo: '/assets/img/logo-techskin.svg' },
              { n: '003', label: 'Zero-Swell Membrane Base with microporous hydrophobic structure', desc: 'Low volume change in water · stable breathability', logo: '/assets/img/logo-tolrite.svg' }
            ],
            brandLogos: ['/assets/img/logo-tolrite.svg']
          },
          {
            bgType: 'gradient',
            bgGradient: 'linear-gradient(135deg, #0a1e3f 0%, #173a5a 100%)',
            logoType: 'text',
            titleText: 'TECHSKIN',
            subtitle: 'BREATHABLE DEFENSE SYSTEM',
            badge: 'TECH',
            features: [
              { n: '001', label: 'Ultra-Thin Breathable Film', desc: 'Moisture transmission >8000g/m²·24h, dry feel', logo: null },
              { n: '002', label: 'Lightweight Protection', desc: 'Weight reduced 35%, protection maintained', logo: null },
              { n: '003', label: 'Flexible Bonding', desc: 'Body-conforming stretch, freedom of movement', logo: null }
            ],
            brandLogos: ['/assets/img/logo-techskin.svg']
          },
          {
            bgType: 'gradient',
            bgGradient: 'linear-gradient(135deg, #0b1f3a 0%, #143f4a 100%)',
            logoType: 'text',
            titleText: 'OUTDOOR PROTECTION',
            subtitle: 'OUTDOOR PROTECTION MATERIALS',
            badge: 'PROTECT',
            features: [
              { n: '001', label: 'Water-Repellent Finish', desc: 'Surface tension >130°, rain beads off', logo: null },
              { n: '002', label: 'Windproof & Warm', desc: 'Wind tunnel tested, airflow <5CFM', logo: null },
              { n: '003', label: 'Abrasion & Tear Resistant', desc: 'Martindale >20000 cycles', logo: null }
            ],
            brandLogos: ['/assets/img/logo-tolrite.svg', '/assets/img/logo-techskin.svg']
          },
          {
            bgType: 'gradient',
            bgGradient: 'linear-gradient(135deg, #0a1730 0%, #1b2b46 100%)',
            logoType: 'text',
            titleText: 'ECO RECYCLED',
            subtitle: 'ECO RECYCLED MATERIALS',
            badge: 'ECO',
            features: [
              { n: '001', label: 'GRS Certified Recycled Fiber', desc: 'Recycled content >50%', logo: null },
              { n: '002', label: 'Circular Recycling', desc: 'Garment-to-garment closed loop', logo: null },
              { n: '003', label: 'Low Carbon', desc: '42% lower CO₂ per ton', logo: null }
            ],
            brandLogos: ['/assets/img/logo-tolrite.svg', '/assets/img/logo-techskin.svg']
          }
        ]
      };
      var posters = (function () {
        /* 兼容层：把 CMS 的 blocks 数组，或本地 flat POSTERS，统一归一到 blocks 结构 */
        function flatToBlocks(flat) {
          var blocks = [];
          blocks.push({
            type: 'hero',
            payload: {
              bgType: flat.bgType || 'image',
              bgGradient: flat.bgGradient || '',
              logoType: flat.logoType || 'svg',
              logo: flat.logo || '',
              titleText: flat.titleText || '',
              subtitle: flat.subtitle || '',
              badge: flat.badge || ''
            }
          });
          if (flat.features && flat.features.length) {
            blocks.push({ type: 'features', payload: { items: flat.features } });
          }
          if (flat.brandLogos && flat.brandLogos.length) {
            blocks.push({ type: 'logos', payload: { items: flat.brandLogos } });
          }
          return blocks;
        }
        var cms = window.__CMS_BANNERS__;
        if (cms && cms.length) {
          return cms.map(function (b) {
            var blocks = (b && b.blocks && b.blocks.length) ? b.blocks : flatToBlocks(b || {});
            return {
              blocks: blocks
                .filter(function (blk) { return blk && blk.type; })
                .map(function (blk) {
                  return { type: blk.type, payload: blk.payload || {} };
                })
            };
          });
        }
        var flat = POSTERS[LOCALE] || POSTERS.zh;
        return flat.map(function (p) { return { blocks: flatToBlocks(p) }; });
      })();

      var bgA = document.getElementById('bgA');
      var bgB = document.getElementById('bgB');
      var bgFront = bgA, bgBack = bgB;
      var heroLogoImg = document.getElementById('heroLogoImg');
      // 预加载每个海报的 hero image（blocks 解析），避免首次切换闪白
      posters.forEach(function (p) {
        (p.blocks || []).forEach(function (b) {
          if (b.type === 'hero' && b.payload.bgType === 'image' && b.payload.bg) {
            var pre = new Image(); pre.src = b.payload.bg;
          }
        });
      });
      // 同时预加载移动端小图(与 CSS image-set 一致)
      (new Image()).src = '/assets/img/ad-bg-m.webp';
      var heroLogoText = document.getElementById('heroLogoText');
      var heroSubtitle = document.getElementById('heroSubtitle');
      var heroBadge = document.getElementById('heroBadge');
      var heroFeatures = document.getElementById('heroFeatures');
      var heroLines = document.querySelectorAll('.hero-line');
      var heroNums = document.querySelectorAll('.ind-num');
      var ROTATE_MS = 4500; // 轮播间隔 = 红色填充时长

      // 红条填充:激活项下划线由左向右缓慢填满,非激活项平滑收起
      function setActiveLine(i) {
        heroLines.forEach(function (el, j) {
          var fill = el.querySelector('.line-fill');
          if (!fill) return;
          fill.style.transition = 'transform ' + ROTATE_MS + 'ms linear';
          fill.style.transform = (j === i) ? 'scaleX(1)' : 'scaleX(0)';
        });
      }

      // 切换时重新触发淡入上移动效
      function retrigger(el) {
        if (!el) return;
        el.classList.remove('hero-anim');
        void el.offsetWidth;
        el.classList.add('hero-anim');
      }

      function featHTML(feat, idx) {
        var row = idx === 1 ? '2' : (idx === 2 ? '3' : '');
        var logoHTML = feat.logo
          ? '<img class="feat-logo lo' + row + '" src="' + feat.logo + '" alt="" />'
          : '<img class="feat-logo lo' + row + '" style="display:none" alt="" />';
        return '<div class="feat-row">'
          + '<span class="feat-num f' + row + '">' + feat.n + '</span>'
          + '<span class="feat-slash s' + row + '">/</span>'
          + '<span class="feat-label l' + row + '">' + feat.label + '</span>'
          + '<span class="feat-desc d' + row + '">' + feat.desc + '</span>'
          + logoHTML
          + '</div>';
      }

      var current = 0;
      /* 通用区块渲染器：按 type 分发到对应 DOM 插槽 (方案B blocks) */
      var renderCta = null; /* 若未来 hero 提供 CTA 容器则挂载 */
      var heroCustom = document.getElementById && document.getElementById('heroCustom');
      // 默认内容（custom-html 时隐藏）的根：hero 标题/副标/角标/特性
      var defaultContentEls = [];
      var _q = function (id) { return document.getElementById(id); };
      var _qAll = function (sel) {
        var arr = [];
        if (document.querySelectorAll) arr = Array.prototype.slice.call(document.querySelectorAll(sel));
        return arr;
      };
      function renderCustomHtml(pay) {
        var html = pay.html || '';
        if (heroCustom) {
          heroCustom.innerHTML = html;
          heroCustom.style.display = html ? 'block' : 'none';
        }
        // 隐藏/显示默认内容
        var defaultEls = [];
        ['heroLogo', 'heroSubtitle', 'heroBadge', 'heroFeatures'].forEach(function (id) {
          var el = _q(id); if (el) defaultEls.push(el);
        });
        _qAll('.hero-dots').forEach(function (el) { defaultEls.push(el); });
        defaultEls.forEach(function (el) {
          el.style.display = html ? 'none' : '';
        });
        if (html && renderCta) { /* nothing */ }
      }
      function renderBlock(block) {
        var type = block.type, pay = block.payload || {};
        if (type === 'custom-html') { renderCustomHtml(pay); return; }
        switch (type) {
          case 'hero': {
            var isMb = window.innerWidth <= 1024;
            var bgUrl = pay.bg || '/assets/img/ad-bg.webp';
            var bgMUrl = '/assets/img/ad-bg-m.webp';
            var bgValue;
            if (pay.bgType === 'image') {
              bgValue = isMb
                ? 'image-set(url(' + bgMUrl + ') 1x, url(' + bgMUrl + ') 2x)'
                : 'image-set(url(' + bgMUrl + ') 1x, url(' + bgUrl + ') 2x)';
            } else {
              bgValue = pay.bgGradient;
            }
            bgBack.style.backgroundImage = bgValue;
            bgBack.classList.add('show');
            bgFront.classList.remove('show');
            var bgTmp = bgFront; bgFront = bgBack; bgBack = bgTmp;
            if (pay.logoType === 'svg') {
              heroLogoImg.style.display = 'block';
              heroLogoImg.src = pay.logo;
              heroLogoText.style.display = 'none';
            } else {
              heroLogoImg.style.display = 'none';
              heroLogoText.style.display = 'block';
              heroLogoText.textContent = pay.titleText;
            }
            heroSubtitle.textContent = pay.subtitle;
            if (heroBadge) heroBadge.textContent = pay.badge;
            retrigger(document.querySelector('.hero-logo'));
            retrigger(heroSubtitle);
            retrigger(heroBadge ? heroBadge.parentNode : null);
            retrigger(heroFeatures);
            break;
          }
          case 'features': {
            var items = (pay.items || []).filter(function (f) { return f && f.label; });
            if (!items.length) { heroFeatures.innerHTML = ''; break; }
            heroFeatures.innerHTML = items.map(featHTML).join('');
            retrigger(heroFeatures);
            break;
          }
          case 'logos': {
            var logos = (pay.items || []).filter(Boolean);
            document.querySelectorAll('.hero-dot').forEach(function (el, j) {
              var holder = el.querySelector('.hd-logo');
              if (!holder) return;
              var img = holder.querySelector('img');
              var src = logos[j] || logos[0] || '';
              if (!img && src) {
                img = document.createElement('img');
                holder.appendChild(img);
              }
              if (img) { img.src = src; img.alt = ''; }
            });
            break;
          }
          case 'cta': {
            if (renderCta) renderCta(pay);
            break;
          }
          default: break;
        }
      }
      function renderPoster(i) {
        var p = posters[i];
        /* 先重置 custom-html 覆盖层；若本屏含 custom-html 区块，下方渲染时会重新覆盖 */
        renderCustomHtml({ html: '' });
        /* hero 区块优先渲染背景，其余区块按顺序渲染 */
        var bs = p.blocks;
        var heroBlock = null;
        for (var k = 0; k < bs.length; k++) {
          if (bs[k].type === 'hero') { heroBlock = bs[k]; break; }
        }
        if (heroBlock) renderBlock(heroBlock);
        for (var m = 0; m < bs.length; m++) {
          if (bs[m].type !== 'hero') renderBlock(bs[m]);
        }
        setActiveLine(i);
        heroNums.forEach(function (el, j) {
          el.classList.toggle('active', j === i);
        });
        document.querySelectorAll('.hero-dot').forEach(function (el) {
          var on = parseInt(el.getAttribute('data-i'), 10) === i;
          el.classList.toggle('active', on);
          el.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        /* 底部品牌小 logo 已由 Logos 区块注入各指示器（.hero-dot > .hd-logo）内，
           由 .hero-dot.active 的 CSS 过渡自动淡入淡出 */
      }

      document.querySelectorAll('[data-i]').forEach(function (el) {
        el.addEventListener('click', function () {
          current = parseInt(el.getAttribute('data-i'), 10);
          renderPoster(current);
          startAuto();
        });
      });

      var autoTimer = null;
      function startAuto() {
        if (autoTimer) clearInterval(autoTimer);
        autoTimer = setInterval(function () {
          current = (current + 1) % posters.length;
          renderPoster(current);
        }, ROTATE_MS);
      }
      renderPoster(0);
      startAuto();

      /* 移动端：Hero 横向滑动切换海报（不干扰纵向滚动） */
      var adZone = document.querySelector('.ad-zone');
      if (adZone) {
        var tSX = null, tSY = null;
        adZone.addEventListener('touchstart', function (e) {
          if (e.touches.length !== 1) return;
          tSX = e.touches[0].clientX; tSY = e.touches[0].clientY;
        }, { passive: true });
        adZone.addEventListener('touchend', function (e) {
          if (tSX === null) return;
          var dx = e.changedTouches[0].clientX - tSX;
          var dy = e.changedTouches[0].clientY - tSY;
          tSX = null; tSY = null;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
            current = (current + (dx < 0 ? 1 : -1) + posters.length) % posters.length;
            renderPoster(current);
            startAuto();
          }
        }, { passive: true });
      }

      /* ========== WHO WE ARE 入场动效 ========== */
      var whoSection = document.querySelector('.who-section');
      if (whoSection) {
        if ('IntersectionObserver' in window) {
          var whoObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) whoSection.classList.add('in-view');
            });
          }, { threshold: 0.2 });
          whoObserver.observe(whoSection);
        } else {
          whoSection.classList.add('in-view');
        }
      }

      /* ========== WHO 数据墙（数字沿左弧连续滑动 + 9点钟放大，丝滑版） ========== */
      (function () {
        var statItems = Array.from(document.querySelectorAll('.stat-item'));
        var label9 = document.querySelector('.stat-rotor .who-label');
        var CX = 773.84, CY = 440;            // 同心圆圆心（相对 who-bottom-right）
        var SOLID = 395, TARGET = SOLID + 10; // 数字最近点离实心线恒 10px
        var STEP_MS = 1500;                   // 单次滑动时长（从容）
        var AUTO_GAP = 1600;                  // 静默自动轮播：一次滑动后停顿再走下一步（周期 ≈3.1s）

        // 数字（顺序与页面 DOM 一致）：9 / 46 / 200+ / 26 / 7
        var isEnWall = LOCALE === 'en';
        var items = isEnWall
          ? [
              { num: '9',    label: '<span class="hl">9</span> production<br>departments.' },
              { num: '46',   label: '<span class="hl">46</span> patents.' },
              { num: '200+', label: 'Over <span class="hl">200</span><br>global partners.' },
              { num: '26',   label: '<span class="hl">26</span> years in<br>functional textile technology.' },
              { num: '7',    label: '<span class="hl">7</span> product<br>standards co-authored.' }
            ]
          : [
              { num: '9',    label: '<span class="hl">九大</span>生产<br>部门。' },
              { num: '46',   label: '<span class="hl">46项</span>专利。' },
              { num: '200+', label: '全球合作伙伴超<br><span class="hl">200家</span>。' },
              { num: '26',   label: '深耕<span class="hl">26年</span><br>功能性科技面料技术。' },
              { num: '7',    label: '<span class="hl">7项</span>产品标准<br>参与制定。' }
            ];
        // 初始槽位（0..4，2 = 9 点钟）：使激活序列为 9→7→26→46→200+→9
        var pos = [2, 4, 3, 0, 1];

        function minDist(Rn, th, h, W) {
          var ax = CX + Rn * Math.sin(th), ay = CY - Rn * Math.cos(th);
          var left = ax - W, right = ax;
          var cxr = Math.max(left, Math.min(CX, right));
          var cyr = Math.max(ay - h, Math.min(CY, ay + h));
          return Math.sqrt((CX - cxr) * (CX - cxr) + (CY - cyr) * (CY - cyr));
        }
        function solveRn(th, h, W) {
          var lo = TARGET, hi = 760;
          for (var k = 0; k < 32; k++) {
            var mid = (lo + hi) / 2;
            if (minDist(mid, th, h, W) < TARGET) lo = mid; else hi = mid;
          }
          return (lo + hi) / 2;
        }
        function mod(x, n) { return ((x % n) + n) % n; }
        function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
        function smoothstep(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
        function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

        function renderFrame(edir, eased) {
          for (var i = 0; i < 5; i++) {
            var p = pos[i] + edir * eased;
            var vc = mod(p, 5);
            var ang = (270 + (2 - vc) * 21) * Math.PI / 180;
            var ad = Math.abs(vc - 2);
            var s = (46 + smoothstep(1 - clamp(ad / 2, 0, 1)) * 104) / 150;        // 9点=1(150px原分辨率,清晰) 其余≈0.307(46px,缩小)
            var op = ad <= 1 ? (1 - ad * 0.35) : (0.65 - (ad - 1) * 0.30); // 9点=1 相邻≈0.65 远端≈0.35（5 个全露）
            var H = 46, h = H / 2, W = items[i].num.length * H * 0.62;
            var Rn = solveRn(ang, h, W);
            var x = CX + Rn * Math.sin(ang);
            var y = CY - Rn * Math.cos(ang);
            var el = statItems[i], numEl = el.querySelector('.stat-num');
            /* 用 !important 写入，避免被移动端 reflow CSS 的 .stat-item{left:auto!important} 覆盖，保住转盘定位 */
            el.style.setProperty('left', x + 'px', 'important');
            el.style.setProperty('top', y + 'px', 'important');
            numEl.style.setProperty('--s', s.toFixed(3));
            numEl.style.opacity = op.toFixed(3);
            numEl.style.filter = 'none';
          }
        }
        function activeIndex() {
          var best = -1, bd = 1e9;
          for (var i = 0; i < 5; i++) {
            var d = Math.abs(mod(pos[i], 5) - 2);
            if (d < bd) { bd = d; best = i; }
          }
          return best;
        }
        function upcomingActiveIndex(dir, eased) {
          var best = -1, bd = 1e9;
          for (var i = 0; i < 5; i++) {
            var p = pos[i] + dir * eased;
            var vc = mod(p, 5);
            var d = Math.abs(vc - 2);
            if (d < bd) { bd = d; best = i; }
          }
          return best;
        }
        function applyLabel(idx) {
          label9.innerHTML = items[idx].label;
          label9.style.opacity = 1;
        }
        function updateLabel() {
          var ai = activeIndex();
          applyLabel(ai);
        }
        var anim = null;
        var labelFading = false;
        function advance(dir) {
          if (anim) return;
          anim = { dir: dir, start: performance.now() };
          label9.style.opacity = 0;
          labelFading = false;
        }
        var wallTimer = null;
        function scheduleAuto() { wallTimer = setTimeout(function () { advance(1); scheduleAuto(); }, AUTO_GAP); }
        function manual(dir) { clearTimeout(wallTimer); advance(dir); scheduleAuto(); }
        function tick(now) {
          if (anim) {
            var ev = clamp((now - anim.start) / STEP_MS, 0, 1);
            renderFrame(anim.dir, easeInOutCubic(ev));
            if (ev >= 1) {
              for (var i = 0; i < 5; i++) pos[i] = mod(pos[i] + anim.dir, 5);
              anim = null;
              renderFrame(0, 0);
              updateLabel();
            } else if (ev >= 0.7 && !labelFading) {
              labelFading = true;
              applyLabel(upcomingActiveIndex(anim.dir, easeInOutCubic(ev)));
            }
          }
          requestAnimationFrame(tick);
        }
        var statBtns = document.querySelectorAll('.who-page-arrows button');
        if (statBtns.length === 2) {
          statBtns[0].addEventListener('click', function () { manual(-1); });
          statBtns[1].addEventListener('click', function () { manual(1); });
        }
        window.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowLeft') manual(-1);
          else if (e.key === 'ArrowRight') manual(1);
        });
        renderFrame(0, 0);
        updateLabel();
        requestAnimationFrame(tick);
        scheduleAuto();
  })();
        /* ========== DEPARTMENTS & PROCESSES 滑块 ========== */
    (function () {
      const track = document.getElementById('track');
      if (!track) return;
      const slides = Array.from(track.children);
      const N = slides.length;
      const capZh = document.getElementById('capZh');
      const capEn = document.getElementById('capEn');
      const idxEl = document.getElementById('deptIndex');
      const dots = Array.from(document.getElementById('deptDots').children);
      const STEP = 796;          // 相邻卡中心距 = stride 796px
      const SW = 1200;
      const containerW = 1820;   // slider 内容区宽度 = 1920 - 2*50 padding

      const firstClone = slides[0].cloneNode(true);
      const lastClone = slides[N - 1].cloneNode(true);
      track.appendChild(firstClone);
      track.insertBefore(lastClone, slides[0]);
      const all = Array.from(track.children);
      let active = 1;

      function render(instant) {
        const translate = containerW / 2 - (active * STEP + SW / 2) + 202; // +202 补偿负 margin-left(-202px)
        if (instant) {
          track.style.transition = 'none';
          all.forEach(s => { s.style.transition = 'none'; s.classList.add('no-anim'); });
        } else {
          track.style.transition = '';
        }
        track.style.transform = 'translateX(' + translate + 'px)';
        const realIdx = (active - 1 + N) % N;
        all.forEach((s, i) => s.classList.toggle('active', i === active));
        dots.forEach((d, i) => d.classList.toggle('active', i === realIdx));
        capZh.textContent = LOCALE === 'en' ? slides[realIdx].dataset.en : slides[realIdx].dataset.zh;
        capEn.textContent = slides[realIdx].dataset.en;
        idxEl.textContent = String(realIdx + 1).padStart(2, '0');
        if (instant) {
          track.offsetHeight;
          track.style.transition = '';
          all.forEach(s => { s.style.transition = ''; s.classList.remove('no-anim'); });
        }
      }
      let lock = false;
      function go(dir) {
        if (lock) return;
        lock = true;
        active += dir;
        render(false);
        setTimeout(() => { lock = false; }, 650);
      }
      track.addEventListener('transitionend', (e) => {
        if (e.target !== track) return;
        if (active >= all.length - 1) { active = 1; render(true); }
        else if (active <= 0) { active = N; render(true); }
      });
      document.getElementById('prev').addEventListener('click', () => go(-1));
      document.getElementById('next').addEventListener('click', () => go(1));
      render(true);
    })();
    

/* ================= block ================= */


  (function () {
    /* ≥768 桌面/平板：整页等比缩放（保动效保关系）；<768 手机：WHO 交给区域重排，其余仍缩放 */
    var DESIGN = [
      { sel: '.ad-zone', h: 1040, reflow: true },
      { sel: '.who-section', h: 1430, reflow: true },
      { sel: '.product-section', h: 1509, reflow: true },
      { sel: '.dept-section', h: 1883, reflow: true },
      { sel: '.why-section', h: 1080, reflow: true },
      { sel: '.trust-abs', h: 1610, reflow: true },
      { sel: '.replica-tail', h: 500, reflow: true }
    ];
    var items = [];
    DESIGN.forEach(function (d) {
      var el = document.querySelector(d.sel);
      if (!el) return;
      var vp = document.createElement('div');
      vp.className = 'sec-vp';
      vp.style.cssText = 'position:relative;width:100%;max-width:1920px;margin:0 auto;overflow:hidden;';
      el.parentNode.insertBefore(vp, el);
      vp.appendChild(el);
      items.push({ el: el, vp: vp, h: d.h, reflow: d.reflow });
    });
    /* 数据墙：套外层包装缩放（转盘淡入动画会重置内层 transform，直接缩内层会被覆盖）。
       包装层继承原始绝对定位（桌面布局不变），数据墙改为填满包装；手机再切 in-flow 缩包装。 */
    var dw = document.querySelector('.who-bottom-right');
    var dclip = null, dwrap = null, dOrig = null;
    if (dw) {
      var dcs = getComputedStyle(dw);
      dOrig = { left: dcs.left, top: dcs.top, width: dcs.width, height: dcs.height, z: dcs.zIndex };
      dwrap = document.createElement('div');
      dwrap.style.cssText = 'position:relative;width:' + dOrig.width + ';height:' + dOrig.height + ';flex:0 0 auto;transform-origin:top center;';
      dclip = document.createElement('div');
      dclip.className = 'who-dw-clip';
      dclip.style.cssText = 'position:absolute;left:' + dOrig.left + ';top:' + dOrig.top + ';width:' + dOrig.width + ';height:' + dOrig.height + ';z-index:' + dOrig.z + ';overflow:hidden;';
      dw.parentNode.insertBefore(dclip, dw);
      dclip.appendChild(dwrap);
      dwrap.appendChild(dw);
      dw.style.position = 'relative';
      dw.style.left = '0px'; dw.style.top = '0px';
      dw.style.width = dOrig.width; dw.style.height = dOrig.height;
      /* 箭头移出缩放层，放到 dclip 底部，手机/桌面都不随 dwrap 缩放。
         注意：.who-page-arrows 是 .who-section 的直接子元素，不是 .who-bottom-right 的后代。 */
      var arrows = document.querySelector('.who-section > .who-page-arrows');
      var arrowsOrig = null;
      if (arrows) {
        arrowsOrig = { parent: arrows.parentNode, next: arrows.nextSibling };
      }
    }
    function fit() {
      var w = window.innerWidth;
      var mobile = w <= 1024;
      var s = Math.min(w / 1920, 1);
      items.forEach(function (it) {
        if (mobile && it.reflow) {
          /* WHO 手机：区域重排，不缩放 */
          it.el.style.transform = 'none';
          it.el.style.width = ''; it.el.style.height = '';
          it.vp.style.height = ''; it.vp.style.overflow = 'visible';
        } else {
          it.el.style.transform = 'scale(' + s + ')';
          it.el.style.transformOrigin = 'top left';
          it.el.style.width = '1920px'; it.el.style.height = it.h + 'px';
          it.vp.style.height = (it.h * s) + 'px'; it.vp.style.overflow = 'hidden';
        }
      });
      /* 数据墙转盘：手机下按原始容器 788 缩放并左对齐，让同心圆右半部分溢出被裁，
         保留 PC 版“左半边圆 + 数字在左 + 箭头在左下”的构图；桌面恢复原始绝对定位。 */
      if (dclip && dwrap) {
        if (mobile) {
          var DW_W = 788;
          var ds = Math.min(1, (w - 40) / DW_W);
          dclip.style.position = 'relative';
          dclip.style.left = 'auto'; dclip.style.top = 'auto';
          dclip.style.width = '100%'; dclip.style.maxWidth = 'none';
          dclip.style.margin = '0';
          dclip.style.display = 'block';
          dclip.style.overflow = 'hidden';
          dwrap.style.transformOrigin = 'top left';
          dwrap.style.transform = 'scale(' + ds + ')';
          dwrap.style.marginLeft = '20px';
          dclip.style.height = (70 + 880 * ds) + 'px';
          if (arrows && arrowsOrig) {
            dclip.appendChild(arrows);
            arrows.style.cssText = 'position:absolute;left:20px;top:auto;right:auto;bottom:16px;transform:none;display:flex;gap:14px;z-index:10;';
          }
        } else {
          /* 桌面（含平板）：dclip 回到数据墙原始绝对位置（left:1131.56 top:550），完整不被裁 */
          dclip.style.position = 'absolute';
          dclip.style.left = dOrig.left; dclip.style.top = dOrig.top;
          dclip.style.width = dOrig.width; dclip.style.maxWidth = 'none';
          dclip.style.margin = '0';
          dclip.style.display = 'block';
          dclip.style.height = dOrig.height;
          dclip.style.overflow = 'hidden';
          dwrap.style.transform = '';
          dwrap.style.marginLeft = '';
          if (arrows && arrowsOrig) {
            arrowsOrig.parent.insertBefore(arrows, arrowsOrig.next);
            arrows.style.cssText = '';
          }
        }
      }
    }
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('load', fit);
  })();
  /* PARTNERS 副标题单行自适应：白框 457px 宽，英文比中文长会被 overflow:hidden 裁掉，必要时缩字号 */
  (function () {
    function fitPartnerSub() {
      var sub = document.querySelector('.t-t-k-f11db9e3b4df');
      if (!sub) return;
      var text = (sub.textContent || '').trim();
      if (!text) return;
      var ACC = 448;
      var spans = sub.querySelectorAll('span');
      if (!spans.length) return;
      var cv = fitPartnerSub.canvas || (fitPartnerSub.canvas = document.createElement('canvas'));
      var ctx = cv.getContext('2d');
      var fs = 20;
      while (fs > 6) {
        ctx.font = fs + 'px Inter, "Helvetica Neue", Arial, sans-serif';
        if (ctx.measureText(text).width <= ACC) break;
        fs -= 0.5;
      }
      for (var i = 0; i < spans.length; i++) {
        if (spans[i].textContent.trim()) spans[i].style.fontSize = fs + 'px';
      }
    }
    fitPartnerSub();
    window.addEventListener('load', fitPartnerSub);
    window.addEventListener('resize', fitPartnerSub);
  })();
  /* 汉堡菜单开关 */
  (function () {
    var t = document.getElementById('navToggle');
    var m = document.querySelector('.menu');
    if (t && m) t.addEventListener('click', function () { m.classList.toggle('nav-open'); });
  })();

  /* PRODUCT 手机/平板：点按切换激活卡，直接复用 PC 的 width 展开动效（非 carousel / scroll-snap） */
  (function () {
    var container = document.querySelector('.product-cards');
    if (!container) return;
    var cards = Array.prototype.slice.call(container.querySelectorAll('.product-card'));
    if (!cards.length) return;
    function isMobile() { return window.innerWidth <= 1024; }
    function setActive(i) {
      // 与 PC 一致：只切换 .active，卡片保持 DOM 顺序不变，激活卡在「原位」弹性展开，
      // 左右折叠卡不挪窝（不 reorder、不滚动），完全复刻 PC 的 has(:hover) 原地展开逻辑。
      cards.forEach(function (c, idx) {
        c.classList.toggle('active', idx === i);
      });
    }
    container.addEventListener('click', function (e) {
      if (!isMobile()) return;
      if (e.target.closest('.product-card-btn')) return;   // 让按钮自身链接生效
      var card = e.target.closest('.product-card');
      if (!card) return;
      var i = cards.indexOf(card);
      if (i >= 0) setActive(i);
    });
    function sync() {
      if (isMobile()) {
        if (!container.querySelector('.product-card.active')) setActive(0);   // 默认激活首卡（等同 PC 首卡常开）
      } else {
        cards.forEach(function (c) { c.classList.remove('active'); });          // 回桌面清除 active，交还 PC :hover 接管
      }
    }
    sync();
    window.addEventListener('resize', sync);
  })();

  /* DEPARTMENTS & PROCESSES 手机/平板：禁用 PC 大步长 translateX 轮播，
     改为小屏版"中间大卡 + 两侧小卡边缘露出"的 scale 轮播，复刻 PC 动效。 */
  (function () {
    function isMobile() { return window.innerWidth <= 1024; }
    if (!isMobile()) return;
    var track = document.getElementById('track');
    if (!track) return;
    var capZh = document.getElementById('capZh');
    var capEn = document.getElementById('capEn');

    // PC JS 已添加首尾 clone 并绑了 transitionend（会处理无限循环），移动端要彻底摆脱它
    var allSlides = Array.prototype.slice.call(track.children);
    if (allSlides.length >= 3) {
      track.removeChild(allSlides[0]);
      track.removeChild(allSlides[allSlides.length - 1]);
    }
    // 克隆 track 以移除 PC 端残留的事件监听，再把新节点插回去
    var fresh = track.cloneNode(true);
    track.parentNode.replaceChild(fresh, track);
    track = fresh;
    var slides = Array.prototype.slice.call(track.children);
    if (!slides.length) return;

    var idx = 0;
    function layout() {
      var vw = window.innerWidth;
      var cardW = vw * 0.60;           // 单张大卡宽度
      var overlap = vw * 0.06;         // 相邻卡重叠量
      var step = cardW - overlap * 2;  // 视觉步长
      var tx = vw * 0.5 - (idx * step + cardW * 0.5) + overlap; // 严格复刻 PC translate 公式
      track.style.transform = 'translateX(' + tx + 'px)';
    }
    function render() {
      slides.forEach(function (s, i) { s.classList.toggle('active', i === idx); });
      if (capZh) capZh.textContent = LOCALE === 'en' ? (slides[idx].dataset.en || '') : (slides[idx].dataset.zh || '');
      if (capEn) capEn.textContent = slides[idx].dataset.en || '';
      layout();
    }
    function go(dir) { idx = (idx + dir + slides.length) % slides.length; render(); }

    // 替换 prev/next 按钮，移除 PC JS 绑定的事件监听
    function replaceBtn(id) {
      var btn = document.getElementById(id);
      if (!btn) return null;
      var clone = btn.cloneNode(true);
      btn.parentNode.replaceChild(clone, btn);
      clone.id = id;
      return clone;
    }
    var prev = replaceBtn('prev');
    var next = replaceBtn('next');
    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });

    // 触屏手势：跟随手指拖动，超过阈值吸附切页
    var startX = 0, startY = 0, baseTx = 0, dragging = false, moved = false;
    var dragEl = track.parentElement || track; // 在 track 上绑定可能因 transform 偏斜，优先取可见容器
    var container = document.querySelector('.dept-section') || track.parentElement || track;
    function getBaseTx() {
      var m = window.getComputedStyle(track).transform;
      if (!m || m === 'none') return 0;
      var parts = m.match(/matrix\(([^)]+)\)/);
      return parts ? parseFloat(parts[1].split(',')[4]) : 0;
    }
    function setTx(tx, transition) {
      track.style.transition = transition ? 'transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1)' : 'none';
      track.style.transform = 'translateX(' + tx + 'px)';
    }
    function onStart(e) {
      var t = e.touches ? e.touches[0] : e;
      startX = t.clientX; startY = t.clientY;
      baseTx = getBaseTx();
      dragging = true; moved = false;
      setTx(baseTx, false);
    }
    function onMove(e) {
      if (!dragging) return;
      var t = e.touches ? e.touches[0] : e;
      var dx = t.clientX - startX;
      var dy = t.clientY - startY;
      if (!moved && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
        dragging = false;
        return;
      }
      if (Math.abs(dx) > 6) moved = true;
      if (moved) {
        e.preventDefault();
        setTx(baseTx + dx * 0.85, false);
      }
    }
    function onEnd(e) {
      if (!dragging) return;
      dragging = false;
      var t = e.changedTouches ? e.changedTouches[0] : e;
      var dx = t.clientX - startX;
      var vw = window.innerWidth;
      var threshold = Math.max(60, vw * 0.12);
      if (moved && Math.abs(dx) > threshold) {
        go(dx < 0 ? 1 : -1);
      } else {
        render();
      }
    }
    container.addEventListener('touchstart', onStart, { passive: true });
    container.addEventListener('touchmove', onMove, { passive: false });
    container.addEventListener('touchend', onEnd, { passive: true });
    // 鼠标也可拖动（方便调试）
    container.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);

    render();
    window.addEventListener('resize', layout);
  })();

  /* WHY 翻转卡：移动端点按切换图片态，任何时候只有一张显示图片页（含默认首张 workshop） */
  (function () {
    if (!window.matchMedia('(max-width: 1024px)').matches) return;
    var cards = document.querySelectorAll('.why-flip');
    cards.forEach(function (card) {
      // 把箭头从背面移到卡片本体，默认图片页也能看到翻转提示
      var arrow = card.querySelector('.why-arrow');
      var inner = card.querySelector('.why-flip-inner');
      if (arrow && inner && arrow.parentElement !== inner) inner.appendChild(arrow);
      // 记录按下位置，若发生明显滑动则视为滚动而非点击，避免误翻
      var tapStartX = 0, tapStartY = 0;
      card.addEventListener('touchstart', function (e) {
        var t = e.touches[0];
        tapStartX = t.clientX; tapStartY = t.clientY;
      }, { passive: true });
      card.addEventListener('click', function (e) {
        var t = e.changedTouches && e.changedTouches[0];
        if (t) {
          var dx = t.clientX - tapStartX, dy = t.clientY - tapStartY;
          if (Math.abs(dx) > 10 || Math.abs(dy) > 10) return;
        }
        var wasImg = card.classList.contains('show-img');
        cards.forEach(function (c) { c.classList.remove('show-img'); });
        if (!wasImg) card.classList.add('show-img');
      });
    });
  })();
