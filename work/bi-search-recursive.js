function recBinSearch(arr, value, min = 0, max = arr.length-1){
    if (min>max) return -1;
    else{ 
        let middle = Math.floor((max+min)/2);
        if(arr[middle] == value) return middle;
        else if(arr[middle] < value) min = middle+1;
        else if (arr[middle] > value) max = middle-1;
        return recBinSearch(arr, value, min, max);
    }
}

arr = [1,2,3,4,7,8]

console.log(recBinSearch(arr, 8));
console.log(recBinSearch(arr, 5));

