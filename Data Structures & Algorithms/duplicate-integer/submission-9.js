class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let arrayLength = nums.length;
        let found = false
        for (let i = 0; i < arrayLength; i++ ) {
            for (let j = i+1; j < arrayLength; j++){
                if (nums[i] === nums[j]){
                    found = true;
                    return true;
                }
            }
            if (found) {
                break;
            }
        }
        return false
    }
}
