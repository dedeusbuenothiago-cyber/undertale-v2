const soul = document.getElementById("soul");
const arena = document.getElementById("arena");
const sans = document.getElementById("sans");

const scoreText = document.getElementById("score");
const hpText = document.getElementById("hp");
const bossHpText = document.getElementById("bossHp");
const spawnTimerText = document.getElementById("spawnTimer");

const dialog = document.getElementById("dialog");

let x = 290;
let y = 190;

let hp = 20;
let score = 0;
let bossHp = 100;

let spawnTime = 60;

let invincible = false;
let bossFight = false;

let bulletSpeed = 5;

const keys = {};

/* CONTROLES */
document.addEventListener("keydown",(e)=>{
    keys[e.key]=true;
});

document.addEventListener("keyup",(e)=>{
    keys[e.key]=false;
});

/* MOVIMENTO */
function update(){

    let speed = 4;

    if(keys["Shift"]) speed = 7;

    if(keys["ArrowLeft"]) x -= speed;
    if(keys["ArrowRight"]) x += speed;
    if(keys["ArrowUp"]) y -= speed;
    if(keys["ArrowDown"]) y += speed;

    x = Math.max(0,Math.min(580,x));
    y = Math.max(0,Math.min(380,y));

    soul.style.left = x + "px";
    soul.style.top = y + "px";

    requestAnimationFrame(update);
}

update();

/* SCORE */
setInterval(()=>{
    score++;
    scoreText.textContent = score;
},100);

/* TIMER SANS */
const timerInterval = setInterval(()=>{

    spawnTime--;

    if(spawnTime >= 0){
        spawnTimerText.textContent = spawnTime;
    }

    if(spawnTime <= 0){
        clearInterval(timerInterval);
        spawnTimerText.textContent = "AGORA!";
    }

},1000);

/* DANO */
function damagePlayer(){

    if(invincible) return;

    hp--;
    hpText.textContent = hp;

    invincible = true;

    soul.style.opacity = 0.5;

    setTimeout(()=>{
        soul.style.opacity = 1;
        invincible = false;
    },1000);

    if(hp <= 0){
        alert("GAME OVER\nPontuação: " + score);
        location.reload();
    }
}

/* PROJÉTEIS */
function createBullet(){

    const bullet = document.createElement("div");
    bullet.className = "bullet";

    let xPos, yPos;
    let dx = 0;
    let dy = 0;

    const side = Math.floor(Math.random()*4);

    if(side===0){
        xPos = Math.random()*580;
        yPos = 0;
        dy = bulletSpeed;
    }

    if(side===1){
        xPos = Math.random()*580;
        yPos = 380;
        dy = -bulletSpeed;
    }

    if(side===2){
        xPos = 0;
        yPos = Math.random()*380;
        dx = bulletSpeed;
    }

    if(side===3){
        xPos = 580;
        yPos = Math.random()*380;
        dx = -bulletSpeed;
    }

    bullet.style.left = xPos + "px";
    bullet.style.top = yPos + "px";

    arena.appendChild(bullet);

    const move = setInterval(()=>{

        xPos += dx;
        yPos += dy;

        bullet.style.left = xPos + "px";
        bullet.style.top = yPos + "px";

        if(
            Math.abs(xPos - x) < 20 &&
            Math.abs(yPos - y) < 40
        ){
            damagePlayer();
        }

        if(xPos < -50 || xPos > 650 || yPos < -50 || yPos > 450){
            bullet.remove();
            clearInterval(move);
        }

    },16);
}

setInterval(createBullet,350);

/* CORAÇÃO */
function spawnHeart(){

    const heart = document.createElement("div");
    heart.className = "heart";

    heart.style.left = Math.random()*560 + "px";
    heart.style.top = Math.random()*360 + "px";

    arena.appendChild(heart);

    const check = setInterval(()=>{

        const hx = heart.offsetLeft;
        const hy = heart.offsetTop;

        if(Math.abs(hx - x) < 25 && Math.abs(hy - y) < 25){

            hp += 2;
            if(hp > 20) hp = 20;

            hpText.textContent = hp;

            heart.remove();
            clearInterval(check);
        }

    },50);

    setTimeout(()=>{
        if(heart.isConnected){
            heart.remove();
            clearInterval(check);
        }
    },8000);
}

setInterval(spawnHeart,10000);

/* BOSS START */
setTimeout(()=>{

    bossFight = true;
    sans.style.display = "block";
    bulletSpeed = 10;

    dialog.innerHTML = "* Sans entrou na luta!";
    spawnTimerText.textContent = "BOSS ATIVO";

    setInterval(sideWall,3000);

},60000);

/* OSSOS LATERAIS (CORRIGIDO) */
function sideWall(){

    for(let i=0;i<7;i++){

        const bone = document.createElement("div");
        bone.className = "bullet";

        let xPos = 0;
        let yPos = i * 60;

        bone.style.left = xPos + "px";
        bone.style.top = yPos + "px";

        arena.appendChild(bone);

        const move = setInterval(()=>{

            xPos += bulletSpeed;

            bone.style.left = xPos + "px";

            if(
                Math.abs(xPos - x) < 20 &&
                Math.abs(yPos - y) < 40
            ){
                damagePlayer();
            }

            if(xPos > 650){
                bone.remove();
                clearInterval(move);
            }

        },16);
    }
}

/* HP DO BOSS */
setInterval(()=>{

    if(!bossFight) return;

    bossHp--;
    bossHpText.textContent = bossHp;

    if(bossHp <= 0){
        alert("VOCÊ DERROTOU SANS!\nPontuação: " + score);
        location.reload();
    }

},1000);