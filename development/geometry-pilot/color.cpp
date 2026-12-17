// SPDX-License-Identifier: MIT
#include <cmath>
#include <algorithm>
using namespace std;
extern "C" void raster(double *xyz,int *faces,int n,double *depth, int W){
 for (int i=0;i<n;i++){
  double* a=xyz+3*faces[i*3],*b=xyz+3*faces[i*3+1],*c=xyz+3*faces[i*3+2];
  double bx=b[0]-a[0],by=b[1]-a[1],cx=c[0]-a[0],cy=c[1]-a[1],d=bx*cy-by*cx;
  if(abs(d)<1e-13)continue;
  int x0=max(0,int(ceil(min({a[0],b[0],c[0]})))),x1=min(W-1,int(floor(max({a[0],b[0],c[0]}))));
  int y0=max(0,int(ceil(min({a[1],b[1],c[1]})))),y1=min(W-1,int(floor(max({a[1],b[1],c[1]}))));
  for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){
   double u=((x-a[0])*cy-(y-a[1])*cx)/d,v=(bx*(y-a[1])-by*(x-a[0]))/d;
   if(u<0||v<0||u+v>1)continue;
   depth[y*W+x]=max(depth[y*W+x],a[2]*(1-u-v)+b[2]*u+c[2]*v);
  }
 }
}
