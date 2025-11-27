let inputName =document.getElementById("nama")
let inputKota =document.getElementById("kota")
let inputPesan=document.getElementById("pesan")

inputName.addEventListener("input", function
    (event){
        const hasilnama = document.getElementById("hasil-nama");
        console.log(event)
        hasilnama.textContent = event.target.value;
        // hasilnama.innerText = event.target.value
        localStorage.setItem("nama", event.target.value)
    })

    // inputKota.addEventListener()

    inputKota.addEventListener("change", function
        (event){
        const hasilkota = document.getElementById("hasil-Kota")
        console.log(event.currentTarget.value)
        hasilkota.textContent = event.target.value;
        localStorage.setItem("kota", event.target.value)
    })

    inputPesan.addEventListener("input", function
    (event){
        const hasilPesan = document.getElementById("hasil-pesan");
        console.log(event)
        hasilPesan.textContent = event.target.value;
        localStorage.setItem("pesan", event.target.value)
    })

    // const label = document.getElementsByClassName("input-label")
    const label = document.getElementsByTagName("label")

    for (urutan = 0; urutan < label.length;urutan++){
        label[urutan].style.display = "block"
        label[urutan].style.color = "blue"
        label[urutan].style.fontSize = "10px"
    }

    const input = document.getElementsByTagName("input");
    for (i = 0;i < input.length; i++){
        input[i].style.border = "1px solid red"
    }
