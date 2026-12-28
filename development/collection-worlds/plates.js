const diagrams=[
 '<path d="M43 96L99 57H259L207 96Z" fill="#de9960"/><path d="M53 82V17H248V70M53 27H247" stroke-width="6"/><path d="M105 81L128 64H203L180 81Z" stroke="#187774" stroke-width="6"/><path d="M151 46v20l6 5 6-5V46" fill="#d49743"/><rect x="136" y="15" width="42" height="34" rx="6" fill="#df5620"/><circle cx="157" cy="32" r="11"/>',
 '<rect x="70" y="13" width="160" height="88" rx="16" fill="#cf955c"/><rect x="84" y="25" width="132" height="64" rx="9" fill="#ffedcb"/><path d="M103 56H197" stroke-dasharray="4 4"/><circle cx="81" cy="32" r="6"/><circle cx="81" cy="82" r="6"/><circle cx="219" cy="57" r="6"/>',
 '<g transform="translate(34 15) skewX(-21) scale(1 .56)"><rect x="47" y="65" width="160" height="84" rx="14" fill="#bc9162"/><rect x="62" y="76" width="130" height="62" rx="9" fill="#ffe4b7"/><path d="M57 17V87M57 59V132M196 40V105" stroke-dasharray="5 5"/><g fill="#6aabaa"><circle cx="57" cy="17" r="9"/><circle cx="57" cy="59" r="9"/><circle cx="196" cy="40" r="9"/></g></g>',
 '<rect x="25" y="14" width="148" height="90" rx="19" fill="#ec732f"/><rect x="42" y="25" width="116" height="68" rx="10" fill="#ffe6c6"/><rect x="104" y="29" width="136" height="60" fill="#fffbef"/><path d="M112 80L143 45L161 68L184 48L215 80Z" fill="#33888a"/><path d="M277 60H232L245 49M232 60L245 71" stroke-width="4"/>'
]
export function illustrate(paper,f){
 const figure=(html)=>'<figure class="diagram">'+html+'</figure>'
 const vector=(n)=>figure('<svg viewBox="0 0 300 115" fill="none" stroke="#60381e" stroke-width="2" stroke-linejoin="round">'+diagrams[n]+'</svg>')
 for(const [j,id] of ['front','back','assembly','care'].entries()){
  const el=paper.querySelector('#'+id+' h3')
  if(el)el.insertAdjacentHTML('afterend',vector(j))
 }
 const svg=paper.querySelector('#care svg')
 svg.style.transform=f.loading==='left'?'scaleX(-1)':'rotate(90deg) scale(.7)'
 if(f.wideRight)svg.querySelector('path').setAttribute('transform','translate(28 0)')
}
