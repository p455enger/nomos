import { readFileSync, writeFileSync } from 'node:fs';
import { loadReadings, unfold, type Step } from './unfold.ts';

const folder = new URL('../../records/2026-12-21/', import.meta.url);
const labels: Record<Step, string> = {
  source: '被引旧段与候选', sentence: '引用所在句', local: '同段前后句',
  neighbors: '小节标题与后两段', reasons: '换例的理由', later: '后稿的提问',
};
const escape = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function prose(raw: string) {
  return raw.split(/\n+/).map(s => '<p>' + escape(s)
    .replace(/^\x23\x23 |^&gt; /, '').replace(/\*\*/g, '')
    .replace('[有限确定性](premises.md#L31)', '<mark>有限确定性</mark>') + '</p>').join('');
}

// 所引短句须在指定版本中逐字出现。行间对应和旁注由本次阅读者提出。
function fragment(text: string, needle: string) {
  if (!text.includes(needle)) throw new Error('核对选文：' + needle);
  return escape(needle);
}

export function renderPage() {
  const { readers, history } = loadReadings();
  const [left, right] = unfold('source').split('后稿《理论前提》同节');
  const old = left!.split('\n\n')[1]!;
  const revised = right!.trim().split('\n\n').slice(1);
  const opening = unfold('local').split('\n')[1]!.split('　')[1]!;
  const map = [
    ['证明检查', '改变一项条件，就能找出哪些比较值得复查。', 1, '查明哪些步骤援用了某项假设。', '需要说明怎样找出受影响的步骤时，连读证明例子。'],
    ['检验办法', '判断尚未定型，修订判断的动作已经可以取得确定形式。', 0, '新判断尚无定论，检验它的办法已经可以相当明确。', '若只问结论未定时能否先检验，这段已有根据。'],
    ['探索条件', '明确在什么条件下可以做怎样的变换，哪些关系应当在变换中保持。', 2, '这种有限确定性使人得以试探多种解法，并辨明它们各自能走多远。', '原问要让几种读法分别推演。两位读者最后都选这段作主引。'],
  ] as const;
  const rows = map.map(([name, a, index, b, note]) => `<details class="pair p${index}">
    <summary><span class="term">${name}</span><span class="excerpt">${fragment(old,a)}</span><span class="arrow">→</span>
    <span class="excerpt">${fragment(revised[index]!,b)}</span><span class="expand" aria-hidden="true"></span></summary>
    <div class="body"><strong>${note}</strong><div class="columns"><section><small>初稿 · 所引整段</small>${prose(old).replace(a,'<mark>'+a+'</mark>')}</section>
    <section><small>后稿 · 这一整段</small>${prose(revised[index]!).replace(b,'<mark>'+b+'</mark>')}</section></div></div></details>`).join('');
  const panel = (step: Step, reader: number) => {
    const r = readers[reader]!;
    return `<article><small>${reader === 0 ? '甲' : '乙'} · ${labels[step]}</small>${prose(r[step])}</article>`;
  };
  const tabs = readers[0]!.order.map((step, n) => {
    const id = 's' + n;
    return `<input type="radio" name="part" id="${id}" ${n===0?'checked':''}><label for="${id}">${labels[step]}</label>
      <div class="evidence"><small>本次补给 · ${labels[step]}</small>${prose(unfold(step))}
      <details><summary>查看两位读者收到这份材料时的回答</summary>
      <p class="muted">甲先看同段，乙先看邻段。按所读材料对齐，答复发生的次序见下方图示。</p>
      <div class="columns">${panel(step,0)}${panel(step,1)}</div></details></div>`;
  }).join('');
  const chart = readFileSync(new URL('reading.svg', folder), 'utf8');
  return `<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>量器认不准，能先比较米价吗？ · nomos</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f6f5f0;color:#142f3a;font:16px/1.72 "Microsoft YaHei","Noto Sans SC",sans-serif}
main{max-width:1180px;margin:auto;padding:0 36px 48px}
header,nav,summary,.columns,.steps{display:flex;align-items:center}
header{justify-content:space-between;padding:23px 0 18px;border-bottom:1px solid #c5d0ca}
header b{font:italic bold 26px Georgia,serif;letter-spacing:-1px}header span{margin-left:18px;color:#44626a;font-size:14px}
nav{gap:24px}a{color:#006459;text-underline-offset:5px}nav a{text-decoration:none;font-size:14px}
a:hover{text-decoration:underline}h1,h2,h3,p{margin:0}h1,h2{letter-spacing:-.025em;line-height:1.36}
h1{margin:29px 0 12px;font-size:clamp(27px,3.3vw,40px)}h2{font-size:25px;margin:0 0 8px}
p+p{margin-top:12px}.lead{color:#39525c;font-size:17px}.quote{background:#e6eeec;border-left:4px solid #16776c;margin:21px 0;padding:15px 22px}
.quote p,.excerpt,.body section p{font:18px/1.72 "Noto Serif SC","Songti SC",SimSun,serif}
small,.muted,footer{font-size:14px;color:#506671}small{display:block;color:#08695f;font-weight:600;letter-spacing:.03em}
.head,.pair summary{display:grid;grid-template-columns:100px 1fr 50px 1fr 24px;gap:12px;align-items:center;padding:15px 20px}
.head{font-size:14px;color:#435e66;font-weight:600;padding-top:5px;padding-bottom:10px}
.pair{border-top:1px solid #d7dfdd;background:#fff}.p2{background:#e1f1ec;border-left:4px solid #087667}
.p2 summary{padding-left:16px}.term{font-weight:700}.p2 .term{color:#00685b}.p2 .term:after{content:"本次主引";display:block;font-size:13px;font-weight:400}
.excerpt{text-wrap:balance}.arrow{font-family:Arial,sans-serif;font-size:26px;color:#65858a;text-align:center}
summary,.steps label{cursor:pointer}summary{list-style:none;color:#16424a}summary::-webkit-details-marker{display:none}
summary:hover{background:#ecf2ef}.expand:after{content:"+";color:#2b655c;font:24px Arial}details[open] .expand:after{content:"−"}
.body{border-top:1px dashed #b7c9c3;padding:16px 24px 26px}.columns{gap:28px;align-items:flex-start;margin-top:13px}
.columns>*{flex:1;min-width:0}.columns small{margin-bottom:6px}mark{background:#f9e2a6;color:inherit}
aside{margin:14px 0 20px;font-size:15px}.other{background:#fff;border:1px solid #dce3df;padding:14px 20px}
.other summary,.evidence summary,.sources summary{font-weight:600}.other summary:before,.evidence summary:before,.sources summary:before{content:"＋";margin-right:8px}
details[open]>summary:not(.pair summary):before{content:"−"}details[open]>summary{margin-bottom:10px}
hr{border:0;border-top:1px solid #c6d3cd;margin:33px 0 25px}
.steps{flex-wrap:wrap;margin:18px 0 0;gap:6px}.steps input{position:absolute;opacity:0;width:1px;height:1px}
.steps label{border:1px solid #c5d3d0;padding:7px 13px;background:#fff;border-radius:4px;font-size:15px}
.steps input:checked+label{background:#145950;color:white;border-color:#145950}
.steps input:focus-visible+label{outline:3px solid #c16c2d;outline-offset:2px}
.evidence{display:none;order:1;flex-basis:100%;padding:22px 26px;background:white;margin-top:5px;border:1px solid #dce3df}
input:checked+label+.evidence{display:block}.evidence small{margin-bottom:8px}
.evidence details{border-top:1px solid #dce3df;margin-top:18px;padding-top:14px}
.chart{overflow:auto;margin:18px 0}.chart svg{display:block;width:100%;height:auto;min-width:880px;border:1px solid #dce3df;border-radius:12px}
.sources{margin-top:16px}footer{margin-top:28px;border-top:1px solid #c5d0ca;padding-top:15px}
@media(max-width:760px){
main{padding:0 16px 25px}header{flex-wrap:wrap;gap:12px}header span{margin-left:10px}nav{gap:16px}
.head{display:none}.pair summary{grid-template-columns:1fr 22px;padding:16px}.term,.excerpt{grid-column:1}.expand{grid-area:1/2}.arrow{display:none}
.excerpt:before{content:"初稿　";color:#08695f;font:14px "Microsoft YaHei",sans-serif}
.arrow+.excerpt:before{content:"后稿　"}.columns{display:block}.columns>*+*{margin-top:20px}
.p2 .term:after{display:inline;margin-left:12px}.body,.evidence{padding:16px}.steps label{font-size:14px;padding:6px 9px}.quote{padding:12px 14px}
}
</style>
<main id="top">
<header><div><b>nomos</b><span>研究记录　/　有限确定性</span></div><nav><a href="#pairs">两稿对读</a><a href="#steps">逐步补读</a><a href="#chart">选择的变化</a></nav></header>
<h1>量器认不准，能先比较米价吗？</h1>
<p class="lead">初稿用米价说明“有限确定性”。后稿换用证明，原来一段中的论述分散到了几段。旧问题现在该引哪一段？</p>
<div class="quote"><small>初稿《工程五问》· 引用后的原问</small><p>${escape(opening)}</p></div>
<div id="pairs" class="head"><span>后稿主题</span><span>初稿 · 所引一段中的原话</span><span></span><span>后稿 · 分散在三段中的原话</span><span></span></div>
${rows}
<aside>选一行可并排核对两段原文。行间对应由本次对读提出，后稿保留了问题，未保留这条链接。</aside>
<details class="other"><summary>为什么有人还想引“机器复核”？</summary>
<p>同节稍后才问哪些工作能交给智能体。若要说明委派后的判断责任，才有理由把下面这段纳入考察。</p>${prose(revised[3]!)}</details>
<hr id="steps"><h2>把“这里”放回原句</h2>
<p class="muted">先试着只看引用所在句，再分别读同段前后句和后面两段。选项各自展示新增的文字，可按自己的次序切换。</p>
<div class="steps">${tabs}</div>
<hr id="chart"><h2>先看哪一处，选择有什么变化？</h2>
<div class="chart">${chart}</div>
<p>两位读者都选择了说明探索条件的一段。这是他们给后稿的建议。换例的理由有记录，撤去这条链接的具体理由仍未查明。</p>
<details class="sources"><summary>核对版本和当时的发言</summary>
<p>初稿取 first-convergence.zip，后稿取 before-revision.zip。《理论前提》对应 docs/premises.md，《工程五问》对应 docs/tensions.md。行间对应和标题由整理者拟定。读者甲先读同段，乙先读邻段，乙此前还查过另一仓库的文档模板。</p>
<p>助手回顾选例时写道，“${escape(history.original)}”对《核心问题》的改写建议是“${escape(history.revision)}”。</p>
<p class="muted">2026-12-19 UTC · ${history.uuid}</p></details>
<footer>2026-12-21　·　两份历史快照，一次引用复查　　<a href="#top">回到两稿对读 ↑</a></footer>
</main></html>`;
}

if (import.meta.main) writeFileSync(new URL('reading.html', folder), renderPage() + '\n');
