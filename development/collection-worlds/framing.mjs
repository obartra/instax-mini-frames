// The orbit closes on this same lens in both directions.
export function dockLens(aspect){
 return Math.max(.77,.505/aspect)
}
export function workLens(aspect,finish){
 return Math.max(.686,.505/aspect)+.052*finish
}
export function galleryLens(a){
 const narrow=a<.92
 return {shift:narrow?.148:Math.min(.135,.175/a),crop:Math.max(dockLens(a),.473/(a*(narrow?.685:.54)))}
}

export function loungeLens(a){
 const edge=Math.min(.188,.34/a)
 return {shift:a<1?.148:edge,crop:Math.max(.736,.473/(a*(a<1?.675:.555)))}
}
