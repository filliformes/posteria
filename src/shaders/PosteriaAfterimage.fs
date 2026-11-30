/*{
  "DESCRIPTION": "Afterimage: bright discs circling, each leaving a fading trail of itself, in grey.",
  "CREDIT": "Posteria",
  "ISFVSN": "2",
  "CATEGORIES": ["Generator", "Posteria"],
  "INPUTS": [
    { "NAME": "scale", "TYPE": "float", "MIN": 0.2, "MAX": 4.0, "DEFAULT": 1.0 },
    { "NAME": "detail", "TYPE": "float", "MIN": 0.0, "MAX": 1.0, "DEFAULT": 0.5 },
    { "NAME": "speed", "TYPE": "float", "MIN": 0.0, "MAX": 1.0, "DEFAULT": 0.4 }
  ],
  "PASSES": [ { "TARGET": "trail", "PERSISTENT": true }, {} ]
}*/
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec2 uv=isf_FragNormCoord;
 if(PASSINDEX==0){vec2 c=uv-.5;float a=.006*(speed-.3);float z=1.-.003*(1.+detail*5.);c=mat2(cos(a),-sin(a),sin(a),cos(a))*c*z;
  float prev=max(IMG_NORM_PIXEL(trail,c+.5).r-.0055,0.);float ax=RENDERSIZE.x/RENDERSIZE.y;vec2 p=vec2((uv.x-.5)*ax,uv.y-.5);float b=0.;float t=TIME*speed*1.5;
  for(int i=0;i<6;i++){float fi=float(i);vec2 cc=vec2(cos(t*(i<3?1.:1.6)+fi*1.9)*(.16+.05*fi)*ax,sin(t*(i==3?-1.:1.)+fi*2.7)*(.14+.04*fi));
   float rr=(.035+.035*h21(vec2(fi,9.)))*scale;b=max(b,smoothstep(rr,rr*.55,length(p-cc))*(.55+.45*h21(vec2(fi,2.))));}
  gl_FragColor=vec4(vec3(max(prev,b)),1.);}
 else gl_FragColor=vec4(IMG_NORM_PIXEL(trail,uv).rgb,1.);}
