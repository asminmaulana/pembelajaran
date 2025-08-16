let currentUser = JSON.parse(localStorage.getItem("currentUser"));
if(!currentUser || currentUser.role !== "siswa"){
    window.location.href = "index.html";
}

function showSection(id) {
    document.querySelectorAll('.section').forEach(sec=>sec.style.display='none');
    document.getElementById(id).style.display='block';
}
function logout(){
    localStorage.removeItem("currentUser");
    window.location.href="index.html";
}

// Profil Siswa
function saveFotoSiswa(){
    let file = document.getElementById("fotoSiswa").files[0];
    if(file){
        let reader = new FileReader();
        reader.onload = function(e){
            let dbSiswa = JSON.parse(localStorage.getItem("dbSiswa")) || [];
            dbSiswa = dbSiswa.map(s=>{
                if(s.username===currentUser.username){
                    s.foto = e.target.result;
                }
                return s;
            });
            localStorage.setItem("dbSiswa", JSON.stringify(dbSiswa));
            document.getElementById("previewFotoSiswa").innerHTML = `<img src="${e.target.result}" width="150">`;
        }
        reader.readAsDataURL(file);
    }
}

// Penugasan Siswa
function kirimTugas(){
    let file = document.getElementById("uploadTugas").files[0];
    if(file){
        let reader = new FileReader();
        reader.onload = function(e){
            let dbTugasSiswa = JSON.parse(localStorage.getItem("dbTugasSiswa")) || [];
            dbTugasSiswa.push({username: currentUser.username, file:e.target.result, nama:file.name});
            localStorage.setItem("dbTugasSiswa", JSON.stringify(dbTugasSiswa));
            renderTugasSiswa();
        }
        reader.readAsDataURL(file);
    }
}

function renderTugasSiswa(){
    let dbTugasSiswa = JSON.parse(localStorage.getItem("dbTugasSiswa")) || [];
    let list = dbTugasSiswa.filter(t=>t.username===currentUser.username);
    let html = "<ul>";
    list.forEach(t=>{
        html += `<li>${t.nama}</li>`;
    });
    html += "</ul>";
    document.getElementById("listTugasSiswa").innerHTML = html;
}

// Ulangan Harian
let soalUH1 = JSON.parse(localStorage.getItem("soalUH1")) || [];
let soalUH2 = JSON.parse(localStorage.getItem("soalUH2")) || [];

function renderSoalUH(idSoalDiv, soalArray){
    let html="";
    soalArray.forEach((s,i)=>{
        html+=`<div>
            <p>${i+1}. ${s.soal}</p>
            ${["a","b","c","d","e"].map(opt=>`
            <label>
                <input type="radio" name="uh${i}" value="${opt}"> ${s[opt]}
            </label><br>
            `).join('')}
        </div>`;
    });
    document.getElementById(idSoalDiv).innerHTML = html;
}

function simpanJawaban1(){
    let jawaban=[];
    for(let i=0;i<soalUH1.length;i++){
        let radios = document.getElementsByName(`uh${i}`);
        let val = "";
        for(let r of radios){
            if(r.checked) val=r.value;
        }
        jawaban.push(val);
    }
    localStorage.setItem(`jawabanUH1_${currentUser.username}`, JSON.stringify(jawaban));
    alert("Jawaban Ulangan Harian 1 tersimpan!");
}
function simpanJawaban2(){
    let jawaban=[];
    for(let i=0;i<soalUH2.length;i++){
        let radios = document.getElementsByName(`uh2_${i}`);
        let val = "";
        for(let r of radios){
            if(r.checked) val=r.value;
        }
        jawaban.push(val);
    }
    localStorage.setItem(`jawabanUH2_${currentUser.username}`, JSON.stringify(jawaban));
    alert("Jawaban Ulangan Harian 2 tersimpan!");
}

// Pengecekan Tugas & Nilai
function cekNilai(){
    let dbTugasSiswa = JSON.parse(localStorage.getItem("dbTugasSiswa")) || [];
    let listTugas = dbTugasSiswa.filter(t=>t.username===currentUser.username);
    let jaw1 = JSON.parse(localStorage.getItem(`jawabanUH1_${currentUser.username}`)) || [];
    let jaw2 = JSON.parse(localStorage.getItem(`jawabanUH2_${currentUser.username}`)) || [];
    let soal1 = JSON.parse(localStorage.getItem("soalUH1")) || [];
    let soal2 = JSON.parse(localStorage.getItem("soalUH2")) || [];
    // Hitung skor
    let skor1 = soal1.reduce((acc,s,i)=>(s.jawaban===jaw1[i]? acc+s.skor: acc),0);
    let skor2 = soal2.reduce((acc,s,i)=>(s.jawaban===jaw2[i]? acc+s.skor: acc),0);
    let totalTugas = listTugas.length * 10; // misal setiap tugas nilai 10
    let totalNilai = (skor1+skor2+totalTugas)/3;
    let html = `<p>Skor Penugasan: ${totalTugas}</p>
                <p>Skor Ulangan Harian 1: ${skor1}</p>
                <p>Skor Ulangan Harian 2: ${skor2}</p>
                <p><b>Total Nilai: ${totalNilai}</b></p>`;
    document.getElementById("cekNilai").innerHTML = html;
}

// Render awal
renderTugasSiswa();
renderSoalUH("soalUlangan1", soalUH1);
renderSoalUH("soalUlangan2", soalUH2);
cekNilai();

// Default tampilkan Profil
showSection("profil");

// Tampilkan pesan selamat datang sesuai database siswa
let dbSiswa = JSON.parse(localStorage.getItem("dbSiswa")) || [];
let siswaData = dbSiswa.find(s => s.username === currentUser.username);
if(siswaData){
    document.getElementById("welcomeSiswa").innerText = 
        `Selamat Datang, ${siswaData.nama} (Kelas ${siswaData.kelas})`;
}

// Fungsi untuk membuka file dari base64
function bukaFile(base64, namaFile, type){
    const byteString = atob(base64.split(',')[1]);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for(let i=0;i<byteString.length;i++){
        ia[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([ab], {type: type});
    const url = URL.createObjectURL(blob);
    window.open(url); // buka di tab baru
}
function renderTugasSiswa(){
    let dbTugasSiswa = JSON.parse(localStorage.getItem("dbTugasSiswa")) || [];
    let list = dbTugasSiswa.filter(t=>t.username===currentUser.username);
    let html = "<ul>";
    list.forEach(t=>{
        html += `<li>
            ${t.nama} 
            <button onclick="bukaFile('${t.file}','${t.nama}','${t.type}')">Buka</button>
        </li>`;
    });
    html += "</ul>";
    document.getElementById("listTugasSiswa").innerHTML = html;
}
