/*{
  "DESCRIPTION": "Slit bands: columns of gradient sliding up and down at their own pace, in grey.",
  "CREDIT": "Posteria",
  "ISFVSN": "2",
  "CATEGORIES": ["Generator", "Posteria"],
  "INPUTS": [
    { "NAME": "scale", "TYPE": "float", "MIN": 0.2, "MAX": 4.0, "DEFAULT": 1.0 },
    { "NAME": "detail", "TYPE": "float", "MIN": 0.0, "MAX": 1.0, "DEFAULT": 0.4 },
    { "NAME": "speed", "TYPE": "float", "MIN": 0.0, "MAX": 1.0, "DEFAULT": 0.3 }
  ]
}*/
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec2 uv=isf_FragNormCoord;float bands=3.+floor(detail*48.);float col=floor(uv.x*bands);float hh=h21(vec2(col,3.));float dir=hh>.5?1.:-1.;
 float t=fract(uv.y*(.5+hh*1.8)*scale+hh*7.+dir*TIME*speed*.3);gl_FragColor=vec4(vec3(t),1.);}
