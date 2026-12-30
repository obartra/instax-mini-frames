import fs from 'node:fs'
const rotate=(angles,body)=>angles.map(a=>`<g transform="rotate(${a} 360 385)">${body}</g>`).join('')
for(const night of [false,true]){
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 684" width="720" height="684">
<title>Orbital Diner · ${night?'Night':'Day'} lighting plan</title>
<defs>
<radialGradient id="b"><stop stop-color="#28e6da" stop-opacity=".52"/><stop offset="1" stop-color="#3fb7af" stop-opacity="0"/></radialGradient>
<radialGradient id="a"><stop stop-color="#ffb258" stop-opacity=".91"/><stop offset="1" stop-color="#ff711e" stop-opacity="0"/></radialGradient>
<linearGradient id="blue" x2="0" y2="1"><stop stop-color="#12343d"/><stop offset="1" stop-color="#42c7ae"/></linearGradient>
<linearGradient id="beam" x2="0" y2="1"><stop stop-color="#ffdc80" stop-opacity=".45"/><stop offset="1" stop-color="#ffd47b" stop-opacity=".01"/></linearGradient>
</defs>
<rect width="720" height="684" fill="#101822"/>
<g font-family="DejaVu Sans, sans-serif" fill="#ffe9c8" font-size="20" font-weight="bold">
<circle cx="360" cy="385" r="229" fill="${night?'#1b202c':'#253644'}" stroke="#9badbb" stroke-width="3"/>
<circle cx="360" cy="385" r="219" stroke="#78929f" stroke-width="2" stroke-dasharray="1 9" fill="none"/>
${rotate([31,89,151,209,271,329],'<path d="M290 194 Q360 168 430 194" stroke="#874537" fill="none" stroke-width="19" stroke-linecap="round"/><g fill="#a89983"><circle cx="331" cy="204" r="13"/><circle cx="389" cy="204" r="13"/></g>')}
<path d="M345 450 A67 67 0 1 1 375 450 L375 403 A23.4 23.4 0 1 0 345 403 Z" stroke="#b1aaa1" stroke-width="1.5" fill="${night?'#49403e':'#6f7776'}"/>
<path d="M360 600 V430 M352 440 L360 430 L368 440" stroke="#d1dadf" stroke-dasharray="6 4" stroke-width="2" fill="none"/>
<rect x="331" y="597" width="58" height="14" rx="4" fill="#141d29" stroke="#b1aaa1" stroke-width="2"/>
<text x="360" y="645" font-size="17" text-anchor="middle">Entry</text>
<g opacity="${night?.38:1}">
<path d="M42 0H404 Q320 157 42 78Z" fill="url(#blue)"/>
<path d="M42 78Q320 157 404 0" fill="none" stroke="#96ffed" stroke-width="4"/>
<ellipse cx="341" cy="210" rx="142" ry="205" fill="url(#b)" transform="rotate(-6 341 210)"/>
<path d="M332 105L345 249m-12 -9 12 9 6 -15" fill="none" stroke="#95f4df" stroke-width="3"/>
</g>
<g stroke="#f7cf94" fill="none" opacity="${night?.42:.84}" transform="rotate(-11 203 57)">
<path d="M25 38Q222 141 427 49" stroke-width="9"/><path d="M25 46Q222 149 426 57" stroke-width="2"/></g>
<text x="88" y="44" fill="#c9efff">Gas giant</text>
<text x="20" y="132" fill="#95f4df" font-size="17">${night?'Faint blue rim':'Turquoise fill'}</text>
<g transform="rotate(22.5 360 385)" opacity="${night?0:1}">
<rect x="286" y="139" width="148" height="399" fill="url(#beam)"/>
<path d="M360 91V330m-10 -14 10 14 10 -14M331 134V231M389 134V231" fill="none" stroke="#ffda7e" stroke-width="2.5"/>
</g>
<circle cx="488" cy="77" r="75" fill="url(#a)" opacity="${night?0:1}"/>
<circle cx="488" cy="77" r="27" fill="${night?'#101822':'#ffe99e'}" stroke="#f0c574" stroke-width="2" stroke-dasharray="${night?'5 6':'0'}"/>
<text x="591" y="71" fill="#ffe49a">Star</text>
<text x="591" y="95" font-size="16">${night?'Occulted':'Direct light'}</text>
<g opacity="${night?1:.21}">
${rotate([31,89,151,209,271,329],'<circle cx="360" cy="208" r="74" fill="url(#a)"/><path d="M330 207Q360 202 390 207" fill="none" stroke="#ffd390" stroke-width="5" stroke-linecap="round"/>')}
${rotate([0,120,240],'<circle cx="360" cy="351" r="61" fill="url(#a)"/>')}
<circle cx="360" cy="385" r="30" stroke="#ffc56a" stroke-width="3" fill="none"/>
</g>
${rotate([-6,64,-92],'<rect x="342" y="330" width="36" height="20" rx="7" fill="#101822" stroke="#fff0ca" stroke-width="2"/><path d="M349 345H371" stroke="#ffad56" stroke-width="4"/>')}
<g text-anchor="middle" font-size="18"><text x="360" y="293">Jukebox</text><text x="254" y="392">Files</text><text x="476" y="357">Printer</text></g>
<circle cx="360" cy="385" r="6" fill="#f6ead9"/>
<text x="360" y="408" text-anchor="middle" font-size="13">EYE</text>
<g fill="#ffbf73" font-size="17"><path d="M490 529L559 583H699M388 397L442 550L565 638H699" fill="none" stroke="#efad6f" stroke-width="1.6"/>
<text x="695" y="573" text-anchor="end">Booth lights</text>
<text x="695" y="628" text-anchor="end">Counter cove</text></g>
<text x="22" y="651" font-size="18" letter-spacing="2">${night?'NIGHT':'DAY'}  /  PLAN</text>
</g></svg>`
fs.writeFileSync('dist/study/'+(night?'night':'day')+'.svg',svg)
}
