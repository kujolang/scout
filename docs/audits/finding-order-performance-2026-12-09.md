# Finding sort performance

The security findings sort now normalizes severity, path, numeric line number and label once per finding. The stable merge sort moves indices, then constructs the output array. It keeps the same comparisons and retains discovery order for equal keys.

Three alternating samples on Kujo 1.10.0 on Intel macOS each sorted 1,800 synthetic findings after fixture construction. At baseline c0195d999dd90aa072974c000babb3e96265a132 the median was 593.90 ms. With cached keys it was 273.06 ms, a 54.0% reduction. All six results had the same full-output SHA-256. The change trades auxiliary key storage for fewer string conversions and dictionary lookups. This benchmark measures the sort only.

ARC-007 verified mixed-case strings, numeric line ordering, exact ties, and preservation of the input data. The fast aggregate suite passed, including scan, report, resource-boundary, and installed-runtime checks.
