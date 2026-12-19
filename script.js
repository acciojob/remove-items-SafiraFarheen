const select=document.getElementById("colorSelect");
const btn=document.querySelector('input[type="button"]');

btn.addEventListener("click",() =>{
	if(select.selectedIndex!==-1){
		select.options.remove(select.selectedIndex);
	}
});