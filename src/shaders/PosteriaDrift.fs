/*{
  "DESCRIPTION": "Drift: warped noise folding on itself, in grey (Posteria's Colours setting tints it).",
  "CREDIT": "Posteria",
  "ISFVSN": "2",
  "CATEGORIES": ["Generator", "Posteria"],
  "INPUTS": [
    { "NAME": "scale", "TYPE": "float", "MIN": 0.2, "MAX": 4.0, "DEFAULT": 1.0 },
    { "NAME": "detail", "TYPE": "float", "MIN": 0.0, "MAX": 1.0, "DEFAULT": 0.6 },
    { "NAME": "speed", "TYPE": "float", "MIN": 0.0, "MAX": 1.0, "DEFAULT": 0.3 }
  ]
}*/
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),u.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
void main(){vec2 uv=isf_FragNormCoord;vec2 p=vec2((uv.x-.5)*RENDERSIZE.x/RENDERSIZE.y,uv.y-.5)*scale*3.;float t=TIME*speed*.4;vec2 L=vec2(cos(t),sin(t))*.45;
 vec2 q=vec2(fbm(p+L),fbm(p+vec2(5.2,1.3)-L));vec2 r=vec2(fbm(p+2.5*q*detail+vec2(1.7,9.2)),fbm(p+2.5*q*detail+vec2(8.3,2.8)+L));
 float v=clamp((fbm(p+3.*r*detail)-.22)/.56,0.,1.);gl_FragColor=vec4(vec3(v),1.);}
