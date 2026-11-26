function firstNonRepeatedChar(str) {
 // Write your code here
	if(str.length == 0){
		return null;
	}
	for(let i=0; i<str.length; i++){
		let count = 1;
		for(let j=i+1; j<str.length; j++){
			if(str.charAt(i) == str.charAt(j)){
				count++;
			}
		}
		if(count == 1){
			return str.charAt(i);
		}
	}
	return null;
}
// const input = prompt("Enter a string");
// alert(firstNonRepeatedChar(input)); 
