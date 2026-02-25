let kembalian = 45000
let uang = [50000, 10000, 5000, 2000, 1000]

for (let i = 0; i < uang.length; i++){
    let jumlah = 0;
    while (kembalian >= uang[i]) {
        kembalian -= uang[i];
        jumlah++;
    }
    if (jumlah > 0) {
        console.log("Pecahan Rp: ", uang[i], "sebanyak", jumlah)
    }
}