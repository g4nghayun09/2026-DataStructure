function SelectionSort(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        let minValueIdx = i;
        for (let j = i+1; j < arr.length; j++) {
            if (arr[minValueIdx] > arr[j]) {
                minValueIdx = j;
            }
        }
        // let temp = arr[i];
        // arr[i] = arr[minValueIdx];
        // arr[minValueIdx] = temp;
        [arr[i], arr[minValueIdx]] = [arr[minValueIdx], arr[i]];
    }
    console.log(arr);
    return arr;
}

let arr = [4, 2, 3, 1];
SelectionSort(arr);