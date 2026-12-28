"""Repair the reviewed Meshy exports in model space before mobile packing."""
import numpy as np

def trim(name,pos,norm,uv,indices):
    # Split faces along each edit boundary. Preserve the interpolated atlas UVs.
    triangles=np.column_stack((pos,norm,uv))[indices.reshape(-1,3)]
    def split(faces,axis,value):
        a=faces[:,:,axis]-value
        crosses=(a.min(1)<0)&(a.max(1)>0)
        def side(sign):
            inside=faces[(sign*a).min(1)>=0]
            extra=[]
            for tri in faces[crosses]:
                poly=[]
                for i,p in enumerate(tri):
                    q=tri[(i+1)%3]
                    x,y=p[axis]-value,q[axis]-value
                    if x*sign>=0:poly.append(p)
                    if x*y<0:poly.append(p+(q-p)*x/(x-y))
                for i in range(2,len(poly)):extra.append([poly[0],poly[i-1],poly[i]])
            return np.concatenate([inside,np.asarray(extra).reshape(-1,3,8)])
        return side(-1),side(1)
    if name=='printer':
        # The source includes a fixed extruder, its X rails and torn corner
        # braces. Continue the clean lower posts to the underside of the lid.
        posts,upper=split(triangles,1,.155)
        _,lid=split(upper,1,.535)
        y=posts[:,:,1]
        y[:]=np.interp(y,[-1,-.26,.155],[-1,-.26,.488])
        # Cut away the fused mounts. Seal the cut with a continuous cedar face.
        lid,_=split(lid,1,.543)
        # Retain the original rolled edge. Extend the cut
        # perimeter down to form the apron, then close the underside.
        walls=[]
        for tri in lid:
            edge=tri[np.abs(tri[:,1]-.535)<1e-6]
            upper=tri[np.abs(tri[:,1]-.543)<1e-6]
            if len(upper)==2:
                a,b=upper
                if (b[2]-a[2])*a[0]-(b[0]-a[0])*a[2]<0:a,b=b,a
                center=a.copy();center[:3]=(0,.543,0)
                walls.append([b,a,center])
            if len(edge)!=2:continue
            a,b=edge
            # Orient side faces outwards and underside faces downwards.
            if (b[2]-a[2])*a[0]-(b[0]-a[0])*a[2]<0:a,b=b,a
            c,d=a.copy(),b.copy()
            c[1]=d[1]=.48
            base=c.copy();base[:3]=(0,.48,0)
            walls.extend([[a,b,c],[c,b,d],[c,d,base]])
        triangles=np.concatenate([posts,lid,walls])
        # Reuse uninterrupted cedar grain from the Meshy atlas. The stock
        # lid has a painted black plate that reads as a hard cast shadow.
        top=triangles[:,:,1].min(1)>=.4799
        top&=triangles[:,:,1].max(1)<.55
        v=triangles[top]
        v[:,:,6]=.161+v[:,:,0]*.16
        v[:,:,7]=.609+v[:,:,2]*.135+(v[:,:,1]-.53)*.11
        triangles[top]=v
    else:
        triangles,_=split(triangles,1,.592)
    rows,index=np.unique(triangles.reshape(-1,8).round(6),axis=0,return_inverse=True)
    return rows[:,:3],rows[:,3:6],rows[:,6:],index.ravel()

def reels():
    # Standard 200 mm filament reel with a 52 mm bore. Bake smooth rings
    # after decimation. Role IDs keep the hardware independent of filament tint.
    rows=[];faces=[]
    steel,black,rim,graphite=range(4)
    for side,thread in [(-1,4),(1,5)]:
        def point(x,y,z):
            a=side*.54
            c,s=np.cos(a),np.sin(a)
            return [side*.222+x*c+z*s,.799+y,z*c-x*s+.036]
        def band(r,z,R,Z,color,count=24):
            start=len(rows)
            length=np.hypot(R-r,Z-z)
            for i in range(count):
                a=2*np.pi*i/count
                x,y=np.cos(a),np.sin(a)
                n=np.subtract(point(x*(Z-z),y*(Z-z),r-R),point(0,0,0))/length
                for radius,h in [(r,z),(R,Z)]:
                    rows.append([*point(x*radius,y*radius,h),*n,color])
                j=start+2*i;k=start+2*((i+1)%count)
                faces.extend([j,k,j+1,j+1,k,k+1])
        def quad(points,normal,color):
            first=len(rows)
            n=np.subtract(point(*normal),point(0,0,0))
            for v in points:
                rows.append([*point(*v),*n,color])
            faces.extend(first+i for i in [0,1,2,0,2,3])
        # Slight relief across the filament pack and thin injection moulded rims.
        for t in range(5):
            z=-.064+t*.0256
            band(.16,z,.162,z+.0128,thread)
            band(.162,z+.0128,.16,z+.0256,thread)
        band(.16,.064,.054,.064,thread)
        band(.054,-.064,.16,-.064,thread)
        band(.19,-.076,.19,-.064,black)
        band(.19,-.064,.054,-.064,black)
        band(.054,-.076,.19,-.076,graphite)
        band(.19,.064,.19,.078,black,32)
        band(.19,.078,.155,.078,graphite,32)
        band(.155,.078,.155,.064,black,32)
        band(.08,.064,.08,.08,black,24)
        band(.08,.08,.057,.08,graphite)
        band(.057,.08,.055,.092,rim)
        band(.055,.092,.049,.092,black)
        band(.049,.092,.049,-.076,black)
        for i in range(8):
            a=i*np.pi/4
            def radial(r,w,h):
                return [r*np.cos(a)-w*np.sin(a),r*np.sin(a)+w*np.cos(a),h]
            quad([radial(.074,-.019,.078),radial(.156,-.012,.078),radial(.156,.012,.078),radial(.074,.019,.078)],[0,0,1],graphite)
            for sign in [-1,1]:
                quad([radial(.074,sign*.019,.065),radial(.074,sign*.019,.078),radial(.156,sign*.012,.078),radial(.156,sign*.012,.065)],radial(0,sign,0),black)
        band(.021,-.118,.021,.12,rim,16)
        band(.021,.12,0,.12,black,16)
        for y,h,w,d,z in [(-.10,.11,.016,.012,.099),(-.206,.009,.059,.052,.099)]:
            for axis in range(3):
                for sign in [-1,1]:
                    corners=[np.roll([sign,u,v*sign],axis)*[w,h,d]+[0,y,z] for u,v in [(-1,-1),(1,-1),(1,1),(-1,1)]]
                    quad(corners,np.roll([sign,0,0],axis),steel if axis==2 else graphite)
    rows,reverse=np.unique(np.asarray(rows).round(6),axis=0,return_inverse=True)
    return rows,reverse.ravel()[faces]

if __name__=='__main__':
    import struct
    from pathlib import Path
    rows,idx=reels()
    with Path('dist/garden/reels.bin').open('wb') as out:
        out.write(struct.pack('<II',len(rows),len(idx)))
        out.write(np.rint(rows[:,:3]*32767).astype('<i2').tobytes())
        out.write(np.rint(rows[:,3:6]*127).astype('i1').tobytes())
        out.write(rows[:,6].astype('u1').tobytes())
        out.write(idx.astype('<u2').tobytes())
        print(len(idx)//3,'reel triangles',out.tell(),'bytes')

def cedar_normals(pos,norm,uv,idx):
    # Preserve the hard edges of the joinery across Blender's vertex weld.
    faces=idx.reshape(-1,3)
    v=pos[faces]
    n=np.cross(v[:,1]-v[:,0],v[:,2]-v[:,0])
    n/=np.maximum(1e-10,np.linalg.norm(n,axis=1)[:,None])
    top=(v[:,:,1].min(1)>.475)&(v[:,:,1].max(1)<.55)
    corner=norm[faces].copy()
    corner[top]=n[top,None,:]
    vertices=np.concatenate((v,corner,uv[faces]),axis=2)
    rows,index=np.unique(vertices.reshape(-1,8).round(6),axis=0,return_inverse=True)
    return rows[:,:3],rows[:,3:6],rows[:,6:],index.ravel()
