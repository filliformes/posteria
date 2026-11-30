/*{
  "DESCRIPTION": "Threads: thin ridges of noise, like hair or veins, in grey.",
  "CREDIT": "Posteria",
  "ISFVSN": "2",
  "CATEGORIES": ["Generator", "Posteria"],
  "INPUTS": [
    { "NAME": "scale", "TYPE": "float", "MIN": 0.2, "MAX": 4.0, "DEFAULT": 1.0 },
    { "NAME": "detail", "TYPE": "float", "MIN": 0.0, "MAX": 1.0, "DEFAULT": 0.5 },
    { "NAME": "speed", "TYPE": "float", "MIN": 0.0, "MAX": 1.0, "DEFAULT": 0.3 }
  ]
}*/
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),u.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
void main(){vec2 uv=isf_FragNormCoord;vec2 p=vec2((uv.x-.5)*RENDERSIZE.x/RENDERSIZE.y,uv.y-.5)*scale*2.5;float t=TIME*speed*.4;vec2 L=vec2(cos(t),sin(t))*.3;
 float n=fbm(p+L+fbm(p*.5-L)*1.6);float r=1.-abs(2.*fract(n*(2.+detail*5.))-1.);gl_FragColor=vec4(vec3(pow(r,5.)),1.);}
