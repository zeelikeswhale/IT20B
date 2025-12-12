

arr1 = [4,2,3];

function arrDoWhile(arr){
    output="";

    i = 0;
    do{
        output += arr[i] + " ";
        i++;
    } while(i < arr.length)
    
    console.log(output);
}   

arrDoWhile(arr1);