function firstNonRepeatedChar(str) {
 // Write your code here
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
}
// const input = prompt("Enter a string");
// alert(firstNonRepeatedChar(input)); 
