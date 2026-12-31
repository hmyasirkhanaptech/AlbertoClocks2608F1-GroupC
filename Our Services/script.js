const popup =
document.getElementById("bookingPopup");
document.getElementById("openBooking")
.addEventListener("click" , function (){
    popup.classList.add("show");
});
document.getElementById("closeBooking")
.addEventListener("click" , function (){
    popup.classList.remove("show");
});
popup.addEventListener("click" , function (event){
    if (event.target === popup){
        popup.classList.remove("show");
    }
});
document.getElementById("bookingForm")
.addEventListener("submit" , function(event){
    event.preventDefault();
    alert("Booking form completed successfully!");
    popup.classList.remove("show");
    this.reset();
});