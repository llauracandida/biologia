
const container=document.getElementById('viewer3d');
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(75,container.clientWidth/400,0.1,1000);
const renderer=new THREE.WebGLRenderer();
renderer.setSize(container.clientWidth,400);
container.appendChild(renderer.domElement);

const geometry=new THREE.SphereGeometry(1,64,64);
const material=new THREE.MeshNormalMaterial();
const cell=new THREE.Mesh(geometry,material);
scene.add(cell);

camera.position.z=3;

function animate(){
requestAnimationFrame(animate);
cell.rotation.y+=0.01;
renderer.render(scene,camera);
}
animate();
