function showSection(id) {
    document.querySelectorAll('.section').forEach(sec => sec.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

// Default tampilkan Profil
showSection('profil');

function showSection(id) {
    document.querySelectorAll('.section').forEach(sec => sec.style.display='none');
    document.getElementById(id).style.display='block';
}

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

// Profil
function saveFotoAdmin() {
    let file = document.getElementById("fotoAdmin").files[0];
    if(file) {
        let reader = new FileReader();
        reader.onload = function(e) {
            localStorage.setItem("fotoAdmin", e.target.result);
            document.getElementById("previewFoto").innerHTML = `<img src="${e.target.result}" width="150">`;
        }
        reader.readAsDataURL(file);
    }
}

// Database Siswa
let dbSiswa = JSON.parse(localStorage.getItem("dbSiswa")) || [];
function renderSiswa() {
    let tbody = document.querySelector("#tableSiswa tbody");
    tbody.innerHTML = "";
    dbSiswa.forEach((s,i)=>{
        let row = `<tr>
            <td>${s.nama}</td>
            <td>${s.username}</td>
            <td>${s.kelas}</td>
            <td>${s.password}</td>
            <td><button class="small" onclick="hapusSiswa(${i})">Hapus</button></td>
        </tr>`;
        tbody.innerHTML += row;
    });
}
function addSiswa() {
    let nama = document.getElementById("namaSiswa").value;
    let username = document.getElementById("usernameSiswa").value;
    let kelas = document.getElementById("kelasSiswa").value;
    let password = document.getElementById("passwordSiswa").value;
    if(nama && username && kelas && password){
        dbSiswa.push({nama, username, kelas, password});
        localStorage.setItem("dbSiswa", JSON.stringify(dbSiswa));
        renderSiswa();
        document.getElementById("namaSiswa").value="";
        document.getElementById("usernameSiswa").value="";
        document.getElementById("kelasSiswa").value="";
        document.getElementById("passwordSiswa").value="";
    } else {
        alert("Semua kolom harus diisi!");
    }
}
function hapusSiswa(index){
    if(confirm("Hapus siswa ini?")){
        dbSiswa.splice(index,1);
        localStorage.setItem("dbSiswa", JSON.stringify(dbSiswa));
        renderSiswa();
    }
}

renderSiswa();

// Penugasan
let dbTugas = JSON.parse(localStorage.getItem("dbTugas")) || [];
function renderTugas() {
    let tbody = document.querySelector("#tableTugas tbody");
    tbody.innerHTML="";
    dbTugas.forEach((t,i)=>{
        let row = `<tr>
            <td>${i+1}</td>
            <td>${t.nama}</td>
            <td><button class="small" onclick="hapusTugas(${i})">Hapus</button></td>
        </tr>`;
        tbody.innerHTML+=row;
    });
}
function addTugas() {
    let nama = document.getElementById("namaTugas").value;
    if(nama){
        dbTugas.push({nama});
        localStorage.setItem("dbTugas", JSON.stringify(dbTugas));
        renderTugas();
        document.getElementById("namaTugas").value="";
    } else {
        alert("Nama tugas harus diisi!");
    }
}
function hapusTugas(index){
    if(confirm("Hapus tugas ini?")){
        dbTugas.splice(index,1);
        localStorage.setItem("dbTugas", JSON.stringify(dbTugas));
        renderTugas();
    }
}
renderTugas();

// Default tampilkan Profil
showSection('profil');

// Pengecekan tugas siswa
function renderPenilaian(){
    let dbTugasSiswa = JSON.parse(localStorage.getItem("dbTugasSiswa")) || [];
    let tbody = document.querySelector("#tablePenilaian tbody");
    tbody.innerHTML = "";
    dbTugasSiswa.forEach((t,i)=>{
        let nilai = t.nilai || "";
        let row = `<tr>
            <td>${t.username}</td>
            <td><a href="${t.file}" target="_blank">${t.nama}</a></td>
            <td><input type="number" value="${nilai}" id="nilai${i}" style="width:60px;"></td>
            <td><button onclick="simpanNilai(${i})">Simpan</button></td>
        </tr>`;
        tbody.innerHTML += row;
    });
}
function simpanNilai(i){
    let dbTugasSiswa = JSON.parse(localStorage.getItem("dbTugasSiswa")) || [];
    let val = document.getElementById(`nilai${i}`).value;
    dbTugasSiswa[i].nilai = parseInt(val);
    localStorage.setItem("dbTugasSiswa", JSON.stringify(dbTugasSiswa));
    alert("Nilai tersimpan!");
}
renderPenilaian();

// Ulangan Harian 1
let soalUH1 = JSON.parse(localStorage.getItem("soalUH1")) || [];
function renderTableUH1(){
    let tbody = document.querySelector("#tableUH1 tbody");
    tbody.innerHTML="";
    soalUH1.forEach((s,i)=>{
        tbody.innerHTML+=`<tr>
            <td>${i+1}</td>
            <td>${s.soal}</td>
            <td>${s.a}</td><td>${s.b}</td><td>${s.c}</td><td>${s.d}</td><td>${s.e}</td>
            <td>${s.jawaban}</td>
            <td>${s.skor}</td>
            <td><button onclick="hapusSoalUH1(${i})">Hapus</button></td>
        </tr>`;
    });
}
function tambahSoalUH1(){
    let soal=document.getElementById("soalInput1").value;
    let a=document.getElementById("a1").value;
    let b=document.getElementById("b1").value;
    let c=document.getElementById("c1").value;
    let d=document.getElementById("d1").value;
    let e=document.getElementById("e1").value;
    let jawaban=document.getElementById("jawaban1").value;
    let skor=parseInt(document.getElementById("skor1").value);
    if(soal && a && b && c && d && e && jawaban && skor>=0){
        soalUH1.push({soal,a,b,c,d,e,jawaban,skor});
        localStorage.setItem("soalUH1", JSON.stringify(soalUH1));
        renderTableUH1();
        document.querySelectorAll("#ulangan1 input").forEach(inp=>inp.value="");
        alert("Soal UH1 ditambahkan!");
    } else alert("Semua kolom harus diisi!");
}
function hapusSoalUH1(i){
    if(confirm("Hapus soal ini?")){
        soalUH1.splice(i,1);
        localStorage.setItem("soalUH1", JSON.stringify(soalUH1));
        renderTableUH1();
    }
}
renderTableUH1();

// Ulangan Harian 2
let soalUH2 = JSON.parse(localStorage.getItem("soalUH2")) || [];
function renderTableUH2(){
    let tbody = document.querySelector("#tableUH2 tbody");
    tbody.innerHTML="";
    soalUH2.forEach((s,i)=>{
        tbody.innerHTML+=`<tr>
            <td>${i+1}</td>
            <td>${s.soal}</td>
            <td>${s.a}</td><td>${s.b}</td><td>${s.c}</td><td>${s.d}</td><td>${s.e}</td>
            <td>${s.jawaban}</td>
            <td>${s.skor}</td>
            <td><button onclick="hapusSoalUH2(${i})">Hapus</button></td>
        </tr>`;
    });
}
function tambahSoalUH2(){
    let soal=document.getElementById("soalInput2").value;
    let a=document.getElementById("a2").value;
    let b=document.getElementById("b2").value;
    let c=document.getElementById("c2").value;
    let d=document.getElementById("d2").value;
    let e=document.getElementById("e2").value;
    let jawaban=document.getElementById("jawaban2").value;
    let skor=parseInt(document.getElementById("skor2").value);
    if(soal && a && b && c && d && e && jawaban && skor>=0){
        soalUH2.push({soal,a,b,c,d,e,jawaban,skor});
        localStorage.setItem("soalUH2", JSON.stringify(soalUH2));
        renderTableUH2();
        document.querySelectorAll("#ulangan2 input").forEach(inp=>inp.value="");
        alert("Soal UH2 ditambahkan!");
    } else alert("Semua kolom harus diisi!");
}
function hapusSoalUH2(i){
    if(confirm("Hapus soal ini?")){
        soalUH2.splice(i,1);
        localStorage.setItem("soalUH2", JSON.stringify(soalUH2));
        renderTableUH2();
    }
}
renderTableUH2();

// Total Nilai & Unduh CSV
function hitungTotalNilai(){
    let dbSiswa = JSON.parse(localStorage.getItem("dbSiswa")) || [];
    let dbTugasSiswa = JSON.parse(localStorage.getItem("dbTugasSiswa")) || [];
    let totalNilaiArr = dbSiswa.map(s=>{
        let tugas = dbTugasSiswa.filter(t=>t.username===s.username);
        let totalTugas = tugas.reduce((acc,t)=>acc+(t.nilai||0),0);
        let jaw1 = JSON.parse(localStorage.getItem(`jawabanUH1_${s.username}`)) || [];
        let jaw2 = JSON.parse(localStorage.getItem(`jawabanUH2_${s.username}`)) || [];
        let skorUH1 = soalUH1.reduce((acc,soal,i)=>(soal.jawaban===jaw1[i]? acc+soal.skor: acc),0);
        let skorUH2 = soalUH2.reduce((acc,soal,i)=>(soal.jawaban===jaw2[i]? acc+soal.skor: acc),0);
        let total = (totalTugas+skorUH1+skorUH2)/3;
        return {nama:s.nama,kelas:s.kelas,nilaiTugas:totalTugas,nilaiUH1:skorUH1,nilaiUH2:skorUH2,total
        ,total};
    });
    return totalNilaiArr;
}

function tampilkanTotalNilai(){
    let arr = hitungTotalNilai();
    let html = `<table border="1" cellspacing="0" cellpadding="5">
        <tr>
            <th>Nama</th><th>Kelas</th><th>Nilai Tugas</th><th>Nilai UH1</th><th>Nilai UH2</th><th>Total Nilai</th>
        </tr>`;
    arr.forEach(s=>{
        html+=`<tr>
            <td>${s.nama}</td>
            <td>${s.kelas}</td>
            <td>${s.nilaiTugas}</td>
            <td>${s.nilaiUH1}</td>
            <td>${s.nilaiUH2}</td>
            <td>${s.total.toFixed(2)}</td>
        </tr>`;
    });
    html += `</table>`;
    document.getElementById("listTotalNilai").innerHTML = html;
}

// Unduh CSV
function unduhCSV(){
    let arr = hitungTotalNilai();
    let csv = "Nama,Kelas,Nilai Tugas,Nilai UH1,Nilai UH2,Total Nilai\n";
    arr.forEach(s=>{
        csv += `${s.nama},${s.kelas},${s.nilaiTugas},${s.nilaiUH1},${s.nilaiUH2},${s.total.toFixed(2)}\n`;
    });
    let blob = new Blob([csv], {type:'text/csv'});
    let url = URL.createObjectURL(blob);
    let a = document.createElement("a");
    a.href = url;
    a.download = "total_nilai.csv";
    a.click();
    URL.revokeObjectURL(url);
}

tampilkanTotalNilai();

function bukaFile(base64, namaFile, type){
    // Konversi base64 ke byte array
    const byteString = atob(base64.split(',')[1]);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for(let i=0;i<byteString.length;i++){
        ia[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([ab], {type: type});
    const url = URL.createObjectURL(blob);
    // buka file di tab baru
    window.open(url);
    // atau download otomatis
    // let a = document.createElement("a");
    // a.href = url;
    // a.download = namaFile;
    // a.click();
}
list.forEach(t=>{
    html += `<li>
        ${t.nama} 
        <button onclick="bukaFile('${t.file}','${t.nama}','${t.type}')">Buka</button>
    </li>`;
});
dbTugasSiswa.push({
    username: currentUser.username,
    file:e.target.result, // base64
    nama:file.name,
    type: file.type // simpan MIME type
});
