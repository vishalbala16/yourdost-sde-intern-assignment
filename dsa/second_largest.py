def second_largest(arr):
    """
    Find the second largest unique number in an array.
    
    Approach:
    1. Use a set to track unique numbers while iterating once
    2. Keep track of largest and second largest in single pass
    3. Time Complexity: O(n), Space Complexity: O(1) for tracking variables
    
    Args:
        arr: List of integers
        
    Returns:
        int: Second largest unique number, or -1 if doesn't exist
    """
    if len(arr) < 2:
        return -1
    
    largest = second = float('-inf')
    seen = set()
    
    for num in arr:
        if num in seen:
            continue
        seen.add(num)
        
        if num > largest:
            second = largest
            largest = num
        elif num > second:
            second = num
    
    return second if second != float('-inf') else -1

# Test cases
if __name__ == "__main__":
    # Test case 1
    arr1 = [3, 5, 2, 5, 6, 6, 1]
    result1 = second_largest(arr1)
    print(f"Input: {arr1}")
    print(f"Output: {result1}")  # Expected: 5
    
    # Test case 2
    arr2 = [7, 7, 7]
    result2 = second_largest(arr2)
    print(f"Input: {arr2}")
    print(f"Output: {result2}")  # Expected: -1
    
    # Additional test cases
    print(f"Input: [1, 2] -> Output: {second_largest([1, 2])}")  # Expected: 1
    print(f"Input: [5] -> Output: {second_largest([5])}")  # Expected: -1
    print(f"Input: [1, 1, 2, 2, 3] -> Output: {second_largest([1, 1, 2, 2, 3])}")  # Expected: 2