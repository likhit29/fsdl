function searchTags(){
    let input = document.getElementById('searchInput');
    let filter = input.value.toLowerCase(); 
    let table = document.getElementById('glossaryTable');
    let rows = table.getElementsByTagName('tr');
    for(let i = 1; i < rows.length; i++){
        let rowText= rows[i].innerText.toLowerCase();
            if(rowText.includes(filter)){
            rows[i].style.display = "";
    }
    else{
        rows[i].style.display = "none";
    }
}
}
    
