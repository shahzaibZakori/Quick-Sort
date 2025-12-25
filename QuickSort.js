

let arr = [8,4,3,5,7,9,20, 14, 13, 4, 6]
quickSort(arr, 0, arr.length-1)
console.log(arr)

function quickSort(arr, low, high) {
  if (low >= high) return;

  let p = hoarePartition(arr, low, high);
  quickSort(arr, low, p);
  quickSort(arr, p + 1, high);
}

function hoarePartition(arr, low, high) {
  let pivot = arr[low];
  let i = low - 1;
  let j = high + 1;

  while (true) {
    // move i right
    do {
      i++;
    } while (arr[i] < pivot);

    // move j left
    do {
      j--;
    } while (arr[j] > pivot);

    if (i >= j) return j;

    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
