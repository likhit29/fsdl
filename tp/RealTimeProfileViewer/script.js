function updateProfile(){
    let name = document.getElementById('nameinput').value;
    let role = document.getElementById('roleinput').value;
    let bio = document.getElementById('bio').value;
    document.getElementById("name").innerText = name || "Your Name";
    document.getElementById("role").innerText = role || "Your Role";
    document.getElementById("bioi").innerText = bio || "Your short bio will appear here.";
}