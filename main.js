//Optimized Bubble Sort 
// we already know normal bubble sort 
// is compare the adajecent element and swap if left > right 
// largest element will be at the end each pass
// total comparsion n2/2 = o(n2)

// optimized bubble sort
// we can stop the loop if there is no swapping in the pass 
// this means the array is already sorted 
// this will reduce the number of passes in best case to 1 
// and in worst case it will still be o(n2)

function optimizedBubbleSort(arr) {
   let n = arr.length;

   for (let i = 0; i < n - 1; i++) {
      let swapped = false;

      for (let j = 0; j < n - 1 - 1; j++) {
         if (arr[j] > arr[j + 1]) {
            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
            swapped = true;
         }
      }
      if(!swapped) break;
   }
   return arr;
}

// selection Sort alogrithm
// it is the reverser of bubble sort 
// Instead of bubbling largest to end,

// Selection sort:

//  Finds smallest element
// Places it at beginning

function selectionSort(arr) {
   let n = arr.length;

   for (let i = 0; i < n - 1; i++) {
      let minIndex = i;

      for (let j = i + 1; j < n; j++) {
         if(arr[j] < arr[minIndex]) {
            minIndex = j;
         }
      }

      if(minIndex !== i) {
         let temp = arr[i];
         arr[i] = arr[minIndex];
         arr[minIndex] = temp;
      }
   }

   return arr;
   
}

// Why Merge Sort is O(n log n) is this imporant and merge sort is powerful than bubble sort and selection sort
// Merge sort is O(n log n) because it divides the array into halves log n times and each merge operation takes O(n) time to combine the halves back together. 
// This makes it more efficient than bubble sort and selection sort which are O(n^2) in the worst case. 
// Merge sort is also a stable sorting algorithm and works well with large datasets, making it a powerful choice for sorting tasks.

// Core Idea
// Merge sort uses:
// Divide and Conquer

