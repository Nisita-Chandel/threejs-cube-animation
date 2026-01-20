const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75,
    window.innerWidth/window.innerHeight,
    0.1,
    20
)
camera.position.z = 3;

const geometry = new THREE.BoxGeometry(1,1,7,10,10,10);
const material = new THREE.MeshBasicMaterial({color : "red" , wireframe:true})
const cube = new THREE.Mesh(geometry,material);

cube.scale.z = 2;
cube.rotation.y = 4;

scene.add(cube);

const canvas = document.querySelector("canvas")
const renderer = new THREE.WebGLRenderer({canvas : canvas});
renderer.setSize(window.innerWidth,window.innerHeight);

function animate(){
    window.requestAnimationFrame(animate);
    cube.rotation.y += .001;
    renderer.render(scene,camera);
}
animate();