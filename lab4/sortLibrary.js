const SortLibrary = {
    swapSort(arr, ascending = true) {
        let a = [...arr]
        let comparisons = 0
        let swaps = 0

        for (let i = 0; i < a.length - 1; i++) {
            for (let j = i + 1; j < a.length; j++) {
                if (a[i] === undefined || a[j] === undefined) continue
                comparisons++
                if (ascending ? a[i] > a[j] : a[i] < a[j]) {
                    [a[i], a[j]] = [a[j], a[i]]
                    swaps++
                }
            }
        }
        return { array: a, comparisons, swaps }
    },

    selectionSort(arr, ascending = true) {
        let a = [...arr]
        let comparisons = 0
        let swaps = 0

        for (let i = 0; i < a.length - 1; i++) {
            let min = i
            for (let j = i + 1; j < a.length; j++) {
                if (a[j] === undefined) continue
                comparisons++
                if (ascending ? a[j] < a[min] : a[j] > a[min]) {
                    min = j
                }
            }
            if (min !== i) {
                [a[i], a[min]] = [a[min], a[i]]
                swaps++
            }
        }
        return { array: a, comparisons, swaps }
    },

    insertionSort(arr, ascending = true) {
        let a = [...arr]
        let comparisons = 0
        let swaps = 0

        for (let i = 1; i < a.length; i++) {
            let key = a[i]
            let j = i - 1
            while (j >= 0 && a[j] !== undefined) {
                comparisons++
                if (ascending ? a[j] > key : a[j] < key) {
                    a[j + 1] = a[j]
                    swaps++
                    j--
                } else break
            }
            a[j + 1] = key
        }
        return { array: a, comparisons, swaps }
    },

    shellSort(arr, ascending = true) {
        let a = [...arr]
        let comparisons = 0
        let swaps = 0

        let gap = Math.floor(a.length / 2)
        while (gap > 0) {
            for (let i = gap; i < a.length; i++) {
                let temp = a[i]
                let j = i
                while (j >= gap && a[j - gap] !== undefined) {
                    comparisons++
                    if (ascending ? a[j - gap] > temp : a[j - gap] < temp) {
                        a[j] = a[j - gap]
                        swaps++
                        j -= gap
                    } else break
                }
                a[j] = temp
            }
            gap = Math.floor(gap / 2)
        }
        return { array: a, comparisons, swaps }
    },

    quickSort(arr, ascending = true) {
        let comparisons = 0
        let swaps = 0

        function sort(a) {
            if (a.length <= 1) return a

            let pivot = a[Math.floor(a.length / 2)]
            let left = []
            let right = []
            let equal = []

            for (let el of a) {
                if (el === undefined) continue
                comparisons++
                if (el === pivot) equal.push(el)
                else if (ascending ? el < pivot : el > pivot) left.push(el)
                else right.push(el)
            }
            swaps += left.length + right.length
            return [...sort(left), ...equal, ...sort(right)]
        }

        return { array: sort(arr), comparisons, swaps }
    }
}
