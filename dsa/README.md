# DSA Problem - Second Largest Unique Number

## Problem Statement
Given an array of integers, return the second largest unique number in the array. If it doesn't exist, return -1.

## Solution Approach
- **Time Complexity**: O(n) - Single pass through the array
- **Space Complexity**: O(k) where k is number of unique elements (for the set)
- **Algorithm**: Track largest and second largest while iterating, using a set to handle duplicates

## How to Run
```bash
python second_largest.py
```

## Test Cases
- `[3, 5, 2, 5, 6, 6, 1]` → `5`
- `[7, 7, 7]` → `-1`
- `[1, 2]` → `1`
- `[5]` → `-1`