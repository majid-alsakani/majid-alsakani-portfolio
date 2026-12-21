// Parametric closed tubes. The cross-section twists in the moving radial frame.
const artVertex=`#version 300 es
precision highp float;
layout(location=0) in vec2 uv;
uniform float pitch,yaw,roll,phase,form,spread;
out vec3 P,N,T;
out vec2 st;
const float TAU=6.28318530718;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 curve(float u){
 float a=2.*u;
 float b=3.*u+1.57;
 vec3 p=vec3((2.14+.98*cos(b))*vec2(cos(a),sin(a)),1.12*sin(b));
 if(form>0.5) {
   float n=form<1.5?4.:5.;
   p=vec3((2.24+.73*cos(n*u))*vec2(cos(u),sin(u)),1.32*sin(n*u));
   if(form>1.5)p=vec3((2.3+.68*cos(n*u))*vec2(cos(a),sin(a)),1.28*sin(n*u));
 }
 if(form>2.5)p=vec3((2.1+.91*cos(6.*u))*vec2(cos(u),sin(u)),1.06*sin(6.*u));
 if(form>3.5)p=vec3((2.12+.91*cos(3.*u))*vec2(cos(4.*u),sin(4.*u)),1.35*sin(3.*u));
 return p;
}
vec3 pt(vec2 v){
 float u=v.x; float a=v.y;
 vec3 p=curve(u);
 vec3 w=normalize(curve(u+.001)-curve(u-.001));
 vec3 e=normalize(cross(w,vec3(0.,0.,1.))), f=cross(e,w);
 float r=form>3.5?.37:form>2.5?.49:form<.5?.73:form<1.5?.89:.63;
 r*=1.+.075*cos(3.*a+u*3.+phase)-.035*cos(6.*a-2.*u);
 r+=.029*pow(.5+.5*cos(a*12.),6.);
 vec2 q=rot(2.*u+phase*.4)*vec2(cos(a)*1.04,sin(a)*.89);
 return p+r*(q.x*e+q.y*f);
}
vec3 spin(vec3 p){
 p.xy=rot(roll)*p.xy;p.xz=rot(yaw)*p.xz;p.yz=rot(pitch)*p.yz;return p;
}
void main(){
 st=uv;
 vec3 p=pt(uv);
 vec3 d=normalize(pt(uv+vec2(.001,0))-pt(uv-vec2(.001,0)));
 vec3 b=normalize(pt(uv+vec2(0,.001))-pt(uv-vec2(0,.001)));
 N=spin(normalize(cross(b,d)));T=spin(d);
 P=spin(p+spread*normalize(p-curve(uv.x)));
 gl_Position=vec4(P.xy*vec2(.214,.233)*18./(18.-P.z),-P.z/9.,1.);
}`
const artFragment=`#version 300 es
precision highp float;
uniform float phase;
uniform vec3 tint;
uniform float finish,burst;
in vec2 st;
in vec3 P,N,T;
out vec4 color;
float strip(float a,float b){return exp(-a*a/(b*b));}
void main(){
 if(burst>0.) {
  vec2 cell=floor(st*vec2(35.,18.));
  float seed=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);
  if(seed<burst)discard;
 }
 vec3 v=normalize(vec3(0,0,18)-P);
 vec3 n=normalize(N);
 float edge=1.-abs(dot(n,v));
 vec3 r=reflect(-v,n);
 float u=st.x, a=st.y;
 float k=r.y+.26*r.x+sin(r.z*5.+phase*.38)*.16;
 float j=dot(r,normalize(vec3(.66,-.4,.7)));
 float broad=strip(k-.41,.38);
 float l=strip(k-.52,.11)+.56*strip(k-.21,.02)+.93*strip(j+.13,.087)+.68*strip(r.x+.72,.06);
 float m=strip(k+.43,.26)+.55*strip(r.x-.84,.16);
 float key=clamp(.53+.29*n.y+.12*P.y-.16*P.x+.1*P.z,0.,1.);
 float wave=cos(12.*a);
 float line=strip(1.+wave,.065);
 float big=strip(1.+cos(3.*a),.045);
 float flow=.5+.5*sin(u*6.-phase*1.9+a);
 vec3 chrome=vec3(.2,.31,.48)*broad+vec3(.84,.94,1.)*l;
 vec3 c=vec3(.01,.03,.05)+.045*tint;
 c+=chrome*(.18+.88*key)*(.68+.32*sin(a*3.+u*3.));
 c+=tint*(m*.6+.18*strip(k-.8,.16))*(.43+.57*sin(2.*a+u)*sin(2.*a+u));
 c+=tint*.18*strip(k+.13,.07);
 c+=tint*(.36+key)*pow(edge,2.8);
 c+=vec3(.75,.91,.98)*strip(edge-.88,.054)*.66;
 c*=.75+.25*smoothstep(-1.,.6,wave);
 c+=tint*line*(.05+.51*flow);
 c+=tint*big*(.64+.65*flow)+vec3(.42,.6,.64)*strip(1.+cos(3.*a),.008);
 c+=tint*strip(1.+cos(3.*a),.28)*.22;
 c+=vec3(.1,.14,.15)*(.5+.5*cos(a*94.))*(.1+broad*.54);
 float depth=smoothstep(-1.85,1.05,P.z);
 c*=.21+.79*depth;
 c+=.05*tint*pow(1.-depth,2.);
 if(finish>.5)c=tint*(.14+.75*key)*(.35+.65*depth)+.14*broad+.12*edge;
 if(finish>1.5)c=tint*(.04+.46*edge+.07*key)+chrome*.27+(.42+.4*tint)*pow(edge,3.)+.5*strip(j-.3,.045);
 color=vec4(c,1.);
}`
function knot(canvas){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:true})
 if(!gl)return null
 const program=gl.createProgram()
 for(const [kind,code] of [[gl.VERTEX_SHADER,artVertex],[gl.FRAGMENT_SHADER,artFragment]]){
  const sh=gl.createShader(kind);gl.shaderSource(sh,code);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
  gl.attachShader(program,sh)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('link')
 gl.useProgram(program)
 const verts=[],tri=[],w=360,h=156
 for(let i=0;i<=w;i++)for(let j=0;j<=h;j++){
  verts.push(Math.PI*2*i/w,Math.PI*2*j/h)
  const a=i*(h+1)+j,b=a+h+1
  if(i<w&&j<h)tri.push(a,a+1,b,b,a+1,b+1)
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW)
 gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(0)
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(tri),gl.STATIC_DRAW)
 gl.enable(gl.DEPTH_TEST)
 const locations={}
 for(const key of ['pitch','yaw','roll','phase','form','spread','tint','finish','burst'])locations[key]=gl.getUniformLocation(program,key)
 return function(params,tint){
   gl.viewport(0,0,canvas.width,canvas.height)
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   for(const key in params)gl.uniform1f(locations[key],params[key])
   gl.uniform3fv(locations.tint,tint)
   gl.drawElements(gl.TRIANGLES,tri.length,gl.UNSIGNED_SHORT,0)
 }
}
