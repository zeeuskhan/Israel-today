// Each ad gets its own document so atOptions and document.write cannot collide.
const adHtml = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;width:728px;height:90px;overflow:hidden}</style></head><body><script>var atOptions = {'key':'6b6777c4248ba9b31f1a7f8087ca4b49','format':'iframe','height':90,'width':728,'params':{}};<\/script><script data-cfasync="false" src="https://bicea.org/22/6b6777c4248ba9b31f1a7f8087ca4b49"><\/script></body></html>`;

export default function HorizontalAd() {
  return <aside className="horizontal-ad" aria-label="פרסומת"><div className="horizontal-ad-label">פרסומת</div><div className="horizontal-ad-scroll"><iframe title="Advertisement" srcDoc={adHtml} width="728" height="90" loading="lazy" scrolling="no" referrerPolicy="strict-origin-when-cross-origin" /></div></aside>;
}
