export const javaExamples = {
  search: {
    title: "Linear vs. binary search",
    source: `public class SearchComparison {
    record SearchResult(int index, int comparisons) {}

    static SearchResult linearSearch(int[] values, int target) {
        int comparisons = 0;
        for (int i = 0; i < values.length; i++) {
            comparisons++;
            if (values[i] == target) {
                return new SearchResult(i, comparisons);
            }
        }
        return new SearchResult(-1, comparisons);
    }

    static SearchResult binarySearch(int[] values, int target) {
        int low = 0;
        int high = values.length - 1;
        int comparisons = 0;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            int comparison = Integer.compare(values[mid], target);
            comparisons++;
            if (comparison == 0) {
                return new SearchResult(mid, comparisons);
            }
            if (comparison < 0) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return new SearchResult(-1, comparisons);
    }

    public static void main(String[] args) {
        int[] values = {2, 4, 6, 8, 10, 12, 14, 16};
        int target = 16;
        System.out.println("Linear: " + linearSearch(values, target));
        System.out.println("Binary: " + binarySearch(values, target));
    }
}`,
  },
  array: {
    title: "Update an array",
    source: `import java.util.Arrays;

public class ArrayUpdate {
    public static void main(String[] args) {
        int[] values = {12, 7, 19, 4};
        int index = 2;
        int previous = values[index];
        values[index] = previous + 1;
        System.out.println(Arrays.toString(values));
    }
}`,
  },
  recursion: {
    title: "Recursive countdown",
    source: `public class Countdown {
    static void countDown(int n) {
        if (n == 0) {
            return;
        }
        System.out.println(n);
        countDown(n - 1);
    }

    public static void main(String[] args) {
        countDown(3);
    }
}`,
  },
  sorting: {
    title: "Selection sort",
    source: `import java.util.Arrays;

public class SelectionSort {
    public static void main(String[] args) {
        int[] values = {5, 2, 4, 1};
        for (int i = 0; i < values.length - 1; i++) {
            int minimum = i;
            for (int j = i + 1; j < values.length; j++) {
                if (values[j] < values[minimum]) {
                    minimum = j;
                }
            }
            int temporary = values[i];
            values[i] = values[minimum];
            values[minimum] = temporary;
        }
        System.out.println(Arrays.toString(values));
    }
}`,
  },
} as const;

export type JavaExampleId = keyof typeof javaExamples;
