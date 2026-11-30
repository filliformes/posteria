/*{
  "DESCRIPTION": "Interference: three wave sources drifting, their rings crossing into moiré, in grey.",
  "CREDIT": "Posteria",
  "ISFVSN": "2",
  "CATEGORIES": ["Generator", "Posteria"],
  "INPUTS": [
    { "NAME": "scale", "TYPE": "float", "MIN": 0.2, "MAX": 4.0, "DEFAULT": 1.0 },
    { "NAME": "detail", "TYPE": "float", "MIN": 0.0, "MAX": 1.0, "DEFAULT": 0.5 },
    { "NAME": "speed", "TYPE": "float", "MIN": 0.0, "MAX": 1.0, "DEFAULT": 0.3 }
  ]
}*/
void main(){vec2 uv=isf_FragNormCoord;vec2 p=vec2((uv.x-.5)*RENDERSIZE.x/RENDERSIZE.y,uv.y-.5)*scale;float t=TIME*speed;float v=0.;
 for(int i=0;i<3;i++){float fi=float(i);vec2 c=vec2(cos(fi*2.1),sin(fi*2.1))*.28+vec2(cos(t*.5+fi*1.7),sin(t*.4+fi))*.12;
  v+=sin(length(p-c)*(25.+detail*110.)-t*(fi+1.)*2.);}
 gl_FragColor=vec4(vec3(.5+v/6.),1.);}
