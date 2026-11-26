function firstNonRepeatedChar(str) {
 // Write your code here
	let count = 1;
	let j=1;
	for(let i=0; i<str.length-1; i++){
		if(str.charAt(i) == str.charAt(j)){
			count++;
		}
		else{
			if(count == 1){
				return str.charAt(i);
			}
			count = 1;
		}
		j++;
	}
	if(count > 1 || str.length==0){
		return null;
	}
}
// const input = prompt("Enter a string");
// alert(firstNonRepeatedChar(input)); 
