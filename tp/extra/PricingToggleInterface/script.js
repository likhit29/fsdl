function changePrice(){
    let toggle = document.getElementById('toggle');
    let basic = document.getElementById('basePrice');
    let standard = document.getElementById('standardPrice');
    let premium = document.getElementById('premiumPrice');

    if(toggle.checked){
        basic.innerText = '1999/year';
        standard.innerText = '4999/Year';
        premium.innerText = '9999/Year';
    }
    else{
        basic.innerText = '199/Year';
        standard.innerText = '499/Year';
        premium.innerText = '999/Year';
    }
}