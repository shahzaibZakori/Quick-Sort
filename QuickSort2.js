let arr = [8,4,3,5,7,9,20, 14, 13, 4, 6];
quickSort(arr, 0, arr.length-1);
console.log(arr)


function quickSort(arr, low, high){
 if(low>=high) return;
 let p = lumotoPivot(arr,low, high);
 quickSort(arr, low, p-1);
 quickSort(arr, p+1, high)
}

function lumotoPivot(arr, low, high){
    let pivot = arr[high];
    let i = low;
    for(let j = low; j<high; j++){
        if(arr[j]< pivot){
            [arr[j], arr[i]] = [arr[i], arr[j]]
            i++;
        }
    }
    [arr[high], arr[i]]=[arr[i], arr[high]];
    return i;
}