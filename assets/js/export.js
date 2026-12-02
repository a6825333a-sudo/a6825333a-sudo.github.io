/* SympTalk — summary export (PNG via Canvas, clipboard) */
window.SYMPTALK = window.SYMPTALK || {};

(function () {
  var FONT_STACK = '"Noto Sans KR","Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic","Microsoft YaHei","PingFang SC","Segoe UI",Roboto,Arial,sans-serif';
  var INK = '#12313a';
  var INK2 = '#3f5d68';
  var MUTED = '#6d8894';
  var LINE = '#dbe9ee';
  var CARD = '#f7fbfc';
  var PRIMARY = '#1b7f8c';
  var MINT = '#2f9e8f';
  var WARN = '#a8462f';

  function font(size, weight) {
    return (weight || 400) + ' ' + size + 'px ' + FONT_STACK;
  }

  /* Wrap a string to maxWidth. Breaks at spaces for Latin text and
     character by character for CJK, so long Korean/Chinese sentences wrap. */
  function wrap(ctx, text, maxWidth) {
    var out = [];
    String(text === undefined || text === null ? '' : text).split('\n').forEach(function (paragraph) {
      var line = '';
      var chars = Array.from(paragraph);
      for (var i = 0; i < chars.length; i++) {
        var ch = chars[i];
        var test = line + ch;
        if (line && ctx.measureText(test).width > maxWidth) {
          var sp = line.lastIndexOf(' ');
          if (sp > 0) {
            out.push(line.slice(0, sp));
            line = line.slice(sp + 1) + ch;
          } else {
            out.push(line);
            line = ch;
          }
        } else {
          line = test;
        }
      }
      out.push(line);
    });
    return out.length ? out : [''];
  }

  function measureParagraphs(ctx, lines, size, lh) {
    return lines.length * size * lh;
  }

  function roundRect(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function drawSummary(data, scale) {
    var W = 1000;
    var PAD = 56;
    var innerW = W - PAD * 2;
    var measureCanvas = document.createElement('canvas');
    var m = measureCanvas.getContext('2d');

    /* widest row label across all cards (Spanish labels are long) */
    var labelW = 120;
    m.font = font(15, 700);
    data.parts.forEach(function (part) {
      part.rows.forEach(function (row) {
        labelW = Math.max(labelW, m.measureText(row.label).width + 22);
      });
    });
    labelW = Math.max(110, Math.min(labelW, 240));

    /* ---------- layout pass ---------- */
    var blocks = [];
    var y = 0;

    blocks.push({ type: 'accent' }); y += 10;
    y += 34;
    blocks.push({ type: 'brand', y: y }); y += 20;
    y += 14;

    m.font = font(38, 700);
    var titleLines = wrap(m, data.title, innerW);
    blocks.push({ type: 'title', y: y, lines: titleLines }); y += titleLines.length * 48 + 10;

    m.font = font(17, 500);
    blocks.push({ type: 'meta', y: y, text: data.dateLabel + '  ' + data.dateValue });
    y += 28;
    if (data.langValue) {
      blocks.push({ type: 'metaSmall', y: y, text: data.langLabel + '  ' + data.langValue });
      y += 24;
    }
    y += 14;
    blocks.push({ type: 'rule', y: y }); y += 26;

    /* ---------- parts ---------- */
    data.parts.forEach(function (part, pi) {
      var x = PAD;
      var cardX = PAD;
      var cardY = y;
      var cardW = innerW;
      var padX = 24;
      var contentX = cardX + padX;
      var contentW = cardW - padX * 2;
      var cy = cardY + 22;

      m.font = font(23, 700);
      var nameLines = wrap(m, part.name, contentW - 150);
      var headH = Math.max(34, nameLines.length * 32) + 20;

      var rowLayout = [];
      part.rows.forEach(function (row) {
        m.font = font(15, 700);
        var labelLines = wrap(m, row.label, labelW - 18);
        m.font = font(17, 600);
        var valueLines = wrap(m, row.value, contentW - labelW);
        var h = Math.max(valueLines.length * 25, labelLines.length * 21, 25) + 18;
        rowLayout.push({ labelLines: labelLines, lines: valueLines, h: h });
      });
      m.font = font(16, 400);
      var emptyLines = part.empty ? wrap(m, part.empty, contentW - 20) : [];
      var emptyH = emptyLines.length ? emptyLines.length * 23 + 20 : 0;
      var cardH = headH + rowLayout.reduce(function (s, r) { return s + r.h; }, 0) + emptyH + 10;

      blocks.push({
        type: 'partCard', y: cardY, h: cardH, x: cardX, w: cardW,
        name: part.name, nameLines: nameLines, index: pi + 1,
        intensity: part.intensity, rows: rowLayout, emptyLines: emptyLines,
        contentX: contentX, contentW: contentW, headH: headH
      });
      y = cardY + cardH + 18;
    });

    /* ---------- questions ---------- */
    if (data.questions && data.questions.length) {
      y += 8;
      m.font = font(24, 700);
      blocks.push({ type: 'sectionTitle', y: y, text: data.questionsTitle });
      y += 40;
      data.questions.forEach(function (q, qi) {
        m.font = font(18, 500);
        var lines = wrap(m, q, innerW - 44);
        var h = lines.length * 27 + 12;
        blocks.push({ type: 'question', y: y, lines: lines, h: h });
        y += h;
      });
    }

    if (data.customQuestions && data.customQuestions.length) {
      y += 10;
      m.font = font(18, 700);
      blocks.push({ type: 'customTitle', y: y, text: data.customTitle });
      y += 30;
      data.customQuestions.forEach(function (q) {
        m.font = font(18, 500);
        var lines = wrap(m, q, innerW - 44);
        var h = lines.length * 26 + 8;
        blocks.push({ type: 'question', y: y, lines: lines, h: h });
        y += h;
      });
    }

    /* ---------- footer ---------- */
    y += 24;
    m.font = font(17, 700);
    var discLines = wrap(m, data.disclaimer, innerW - 40);
    var emLines = data.emergency ? wrap(m, data.emergency, innerW - 40) : [];
    m.font = font(15, 500);
    emLines = data.emergency ? wrap(m, data.emergency, innerW - 40) : [];
    var footH = 24 + discLines.length * 25 + (emLines.length ? 14 + emLines.length * 22 : 0) + 24;
    blocks.push({ type: 'footer', y: y, h: footH, discLines: discLines, emLines: emLines });
    y += footH + 18;

    var H = Math.ceil(y + 8);

    /* ---------- paint ---------- */
    var canvas = document.createElement('canvas');
    canvas.width = Math.round(W * scale);
    canvas.height = Math.round(H * scale);
    var ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.textBaseline = 'top';

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    var grad = ctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, '#2a97a4');
    grad.addColorStop(1, '#3cb3a4');

    blocks.forEach(function (b) {
      if (b.type === 'accent') {
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, 10);
      } else if (b.type === 'brand') {
        ctx.font = font(14, 700);
        ctx.fillStyle = PRIMARY;
        ctx.fillText('SYMPTALK', PAD, b.y);
        ctx.font = font(14, 500);
        ctx.fillStyle = MUTED;
        var brandNote = data.brandNote || '';
        if (brandNote) {
          var bw = ctx.measureText('SYMPTALK ').width;
          ctx.fillText(brandNote, PAD + bw + 60, b.y);
        }
      } else if (b.type === 'title') {
        ctx.font = font(38, 700);
        ctx.fillStyle = INK;
        b.lines.forEach(function (ln, i) { ctx.fillText(ln, PAD, b.y + i * 48); });
      } else if (b.type === 'meta') {
        ctx.font = font(17, 500);
        ctx.fillStyle = INK2;
        ctx.fillText(b.text, PAD, b.y);
      } else if (b.type === 'metaSmall') {
        ctx.font = font(15, 500);
        ctx.fillStyle = MUTED;
        ctx.fillText(b.text, PAD, b.y);
      } else if (b.type === 'rule') {
        ctx.strokeStyle = LINE;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(PAD, b.y);
        ctx.lineTo(W - PAD, b.y);
        ctx.stroke();
      } else if (b.type === 'partCard') {
        ctx.fillStyle = CARD;
        roundRect(ctx, b.x, b.y, b.w, b.h, 18);
        ctx.fill();
        ctx.strokeStyle = LINE;
        ctx.lineWidth = 1;
        ctx.stroke();
        /* mint accent strip */
        ctx.fillStyle = MINT;
        roundRect(ctx, b.x, b.y, 6, b.h, 3);
        ctx.fill();

        var top = b.y + 20;
        ctx.fillStyle = PRIMARY;
        ctx.beginPath();
        ctx.arc(b.contentX + 15, top + 15, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = font(14, 700);
        ctx.fillStyle = '#ffffff';
        var num = String(b.index);
        ctx.fillText(num, b.contentX + 15 - ctx.measureText(num).width / 2, top + 8);

        ctx.font = font(23, 700);
        ctx.fillStyle = INK;
        b.nameLines.forEach(function (ln, i) {
          ctx.fillText(ln, b.contentX + 42, top + i * 32 + 1);
        });

        if (b.intensity) {
          ctx.font = font(15, 700);
          var iw = ctx.measureText(b.intensity).width + 24;
          ctx.fillStyle = '#ffffff';
          roundRect(ctx, b.x + b.w - iw - 20, top + 2, iw, 32, 16);
          ctx.fill();
          ctx.strokeStyle = '#cfe4e9';
          ctx.stroke();
          ctx.fillStyle = PRIMARY;
          ctx.fillText(b.intensity, b.x + b.w - iw - 8, top + 10);
        }

        var ry = b.y + b.headH;
        b.rows.forEach(function (row) {
          ctx.strokeStyle = '#e4eff2';
          ctx.setLineDash([3, 4]);
          ctx.beginPath();
          ctx.moveTo(b.contentX, ry + 0.5);
          ctx.lineTo(b.contentX + b.contentW, ry + 0.5);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.font = font(15, 700);
          ctx.fillStyle = MUTED;
          row.labelLines.forEach(function (ln, i) {
            ctx.fillText(ln, b.contentX, ry + 11 + i * 21);
          });

          ctx.font = font(17, 600);
          ctx.fillStyle = INK;
          var vx = b.contentX + labelW;
          row.lines.forEach(function (ln, i) {
            ctx.fillText(ln, vx, ry + 10 + i * 25);
          });
          ry += row.h;
        });

        if (b.emptyLines.length) {
          ctx.font = font(16, 400);
          ctx.fillStyle = MUTED;
          b.emptyLines.forEach(function (ln, i) {
            ctx.fillText(ln, b.contentX, ry + 6 + i * 23);
          });
        }
      } else if (b.type === 'sectionTitle') {
        ctx.font = font(24, 700);
        ctx.fillStyle = INK;
        ctx.fillText(b.text, PAD, b.y);
        ctx.fillStyle = MINT;
        ctx.fillRect(PAD, b.y + 34, 40, 3);
      } else if (b.type === 'question') {
        ctx.fillStyle = MINT;
        ctx.beginPath();
        ctx.arc(PAD + 8, b.y + 12, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = font(18, 500);
        ctx.fillStyle = INK2;
        b.lines.forEach(function (ln, i) {
          ctx.fillText(ln, PAD + 26, b.y + i * 27);
        });
      } else if (b.type === 'customTitle') {
        ctx.font = font(17, 700);
        ctx.fillStyle = PRIMARY;
        ctx.fillText(b.text, PAD, b.y);
      } else if (b.type === 'footer') {
        ctx.fillStyle = '#eef8f7';
        roundRect(ctx, PAD, b.y, innerW, b.h, 14);
        ctx.fill();
        ctx.font = font(17, 700);
        ctx.fillStyle = INK;
        b.discLines.forEach(function (ln, i) {
          ctx.fillText(ln, PAD + 20, b.y + 16 + i * 25);
        });
        if (b.emLines.length) {
          ctx.font = font(15, 500);
          ctx.fillStyle = WARN;
          var ey = b.y + 16 + b.discLines.length * 25 + 12;
          b.emLines.forEach(function (ln, i) {
            ctx.fillText(ln, PAD + 20, ey + i * 22);
          });
        }
      }
    });

    return canvas;
  }

  function stamp(date) {
    function p(n) { return n < 10 ? '0' + n : '' + n; }
    return date.getFullYear() + p(date.getMonth() + 1) + p(date.getDate()) + '-' + p(date.getHours()) + p(date.getMinutes());
  }

  window.SYMPTALK.exportPNG = function (data) {
    return new Promise(function (resolve, reject) {
      try {
        var canvas = drawSummary(data, 2);
        var name = (data.filename || 'SympTalk-summary') + '-' + stamp(new Date()) + '.png';
        if (canvas.toBlob) {
          canvas.toBlob(function (blob) {
            if (!blob) { reject(new Error('toBlob failed')); return; }
            var url = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = url;
            a.download = name;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
            resolve(name);
          }, 'image/png');
        } else {
          var a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = name;
          a.click();
          resolve(name);
        }
      } catch (e) { reject(e); }
    });
  };

  window.SYMPTALK.copyText = function (text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  };

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        ta.style.top = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        ta.remove();
        ok ? resolve() : reject(new Error('copy failed'));
      } catch (e) { reject(e); }
    });
  }

  /* preview helper for testing/PNG sanity checks */
  window.SYMPTALK.canvasToDataURL = function (data, scale) {
    return drawSummary(data, scale || 2).toDataURL('image/png');
  };
})();
