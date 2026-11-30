/*{
  "DESCRIPTION": "Poster colours: maps brightness onto the poster's palette (ink, accent 2, accent 1), or onto ink and ground.",
  "CREDIT": "Posteria",
  "ISFVSN": "2",
  "CATEGORIES": ["Color", "Posteria"],
  "INPUTS": [
    { "NAME": "inputImage", "TYPE": "image" },
    { "NAME": "mode", "TYPE": "long", "VALUES": [0, 1], "LABELS": ["palette", "duotone"], "DEFAULT": 0 },
    { "NAME": "steps", "TYPE": "float", "MIN": 0.0, "MAX": 8.0, "DEFAULT": 0.0 },
    { "NAME": "c1", "TYPE": "color", "DEFAULT": [0.0, 0.0, 0.0, 1.0] },
    { "NAME": "c2", "TYPE": "color", "DEFAULT": [0.1, 0.25, 1.0, 1.0] },
    { "NAME": "c3", "TYPE": "color", "DEFAULT": [1.0, 1.0, 1.0, 1.0] },
    { "NAME": "ground", "TYPE": "color", "DEFAULT": [1.0, 0.3, 0.1, 1.0] }
  ]
}*/
void main(){vec4 s=IMG_THIS_NORM_PIXEL(inputImage);float l=dot(s.rgb,vec3(.299,.587,.114));
 if(steps>1.5)l=floor(l*steps*.9999)/(steps-1.);
 vec3 c=mode==0?(l<.5?mix(c1.rgb,c2.rgb,l*2.):mix(c2.rgb,c3.rgb,l*2.-1.)):mix(c1.rgb,ground.rgb,l);
 gl_FragColor=vec4(c,s.a);}
